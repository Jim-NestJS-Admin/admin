// 与后端 DTO 无关的前端规则，可用 Node 自带运行器验证。
export function allows(grants, requested) {
  const required = typeof requested === "string" ? [requested] : requested;
  return (
    Array.isArray(required) &&
    required.length > 0 &&
    required.every(
      code =>
        typeof code === "string" && code !== "*:*:*" && grants.includes(code)
    )
  );
}

// 代理可能接受连接后一直不转发。等待服务端认证成功，超时后沿用原有关闭与退避路径。
export function watchRealtimeHandshake(socket) {
  const timer = setTimeout(() => {
    clear();
    socket.close();
  }, 10000);
  function clear() {
    clearTimeout(timer);
    socket.removeEventListener("message", receive);
    socket.removeEventListener("close", clear);
  }
  function receive(event) {
    if (event.data === "ready") clear();
  }
  socket.addEventListener("message", receive);
  socket.addEventListener("close", clear);
}

// 不重放原请求。鉴权失败、业务拒绝及限流不触发快速重连。
export function retryRealtimeTicket(failure) {
  return (
    failure.message !== "admin.requestCanceled" &&
    [null, 502, 503, 504].includes(failure.status)
  );
}

export function normalizeFailure(error) {
  const body = error?.response?.data;
  if (
    body &&
    typeof body === "object" &&
    typeof body.code === "number" &&
    typeof body.message === "string"
  ) {
    return {
      code: body.code,
      message: body.message,
      data: body.data ?? null,
      status: error.response.status
    };
  }
  return {
    code: null,
    data: null,
    message:
      error?.code === "ERR_CANCELED"
        ? "admin.requestCanceled"
        : "admin.serviceUnavailable",
    status: error?.response?.status ?? null
  };
}

/** 插件只能使用宿主提供的固定视图，路径与本次会话下发的资源必须完全对应。 */
export function pluginTarget(item) {
  if (
    item?.kind !== "page" ||
    item.view !== "plugin/resource" ||
    typeof item.path !== "string"
  )
    return;
  const match = /^\/plugin\/([a-z][a-z0-9]{1,19})\/([a-z][a-z0-9]{1,19})$/.exec(
    item.path
  );
  if (
    !match ||
    match
      .slice(1)
      .some(key => ["constructor", "prototype", "then"].includes(key)) ||
    item.permission !== "plugin-" + match[1] + ":" + match[2] + ":page"
  )
    return;
  return { id: match[1], resource: match[2], permission: item.permission };
}

export function adaptNavigation(
  items,
  grants,
  allowedViews,
  report = () => {},
  titleFor = item => item.title
) {
  const seenKeys = new Set(),
    seenPaths = new Set();
  const walk = (nodes, depth = 0) => {
    if (!Array.isArray(nodes) || depth > 6) return [];
    return nodes.flatMap(item => {
      if (
        !item ||
        typeof item !== "object" ||
        typeof item.key !== "string" ||
        !/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(item.key) ||
        typeof item.path !== "string" ||
        !/^\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(item.path) ||
        ["/login", "/welcome", "/error", "/redirect"].some(
          path => item.path === path || item.path.startsWith(path + "/")
        ) ||
        typeof item.title !== "string" ||
        seenKeys.has(item.key) ||
        seenPaths.has(item.path)
      ) {
        report("invalid-navigation");
        return [];
      }
      if (item.path === "/platform/modules" || item.view === "platform/modules")
        return [];
      if (item.permission && !allows(grants, item.permission)) return [];
      if (
        item.kind === "page" &&
        (item.view === "plugin/resource" || item.path.startsWith("/plugin/")) &&
        !pluginTarget(item)
      ) {
        report("invalid-plugin-navigation");
        return [];
      }
      if (item.kind === "page" && !allowedViews.has(item.view)) {
        report("unknown-view");
        return [];
      }
      if (!["page", "directory"].includes(item.kind)) return [];
      seenKeys.add(item.key);
      seenPaths.add(item.path);
      const children =
        item.kind === "directory"
          ? walk(item.children ?? [], depth + 1)
          : undefined;
      if (item.kind === "directory" && children.length === 0) return [];
      return [
        {
          path: item.path,
          name: `Resource_${item.key}`,
          ...(item.kind === "page" ? { component: item.view } : {}),
          meta: {
            title: titleFor(item),
            ...(depth > 0 ? { showParent: true } : {}),
            rank: Number.isFinite(item.rank) ? item.rank : 10,
            showLink: !item.hidden,
            keepAlive: item.view !== "plugin/resource" && !!item.keepAlive,
            icon: item.icon ?? undefined
          },
          ...(children ? { children } : {})
        }
      ];
    });
  };
  return walk(items);
}

/** 单次刷新共享 Promise，失败时所有等待者一起拒绝，不留下悬挂请求。 */
export function singleFlight(action) {
  let pending;
  return () => {
    if (!pending)
      pending = Promise.resolve()
        .then(action)
        .finally(() => {
          pending = undefined;
        });
    return pending;
  };
}
