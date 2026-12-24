import SideHouse from "~icons/lucide/house";
import SideUsers from "~icons/lucide/users";
import SideGlobe from "~icons/lucide/globe";
import SideBookOpen from "~icons/lucide/book-open";
import SideClock from "~icons/lucide/clock";
import SideFolder from "~icons/lucide/folder";
import SideBot from "~icons/lucide/bot";
import SideShieldCheck from "~icons/lucide/shield-check";
import SideBell from "~icons/lucide/bell";
import SidePanelsTopLeft from "~icons/lucide/panels-top-left";
import SideNetwork from "~icons/lucide/network";
import SideSettings from "~icons/lucide/settings";
import SideFileSearch from "~icons/lucide/file-search";
import SideCodeXml from "~icons/lucide/code-xml";

export const sideIcons = new Map<string, typeof SideHouse>([
  ["ep/home-filled", SideHouse],
  ["ep/user-filled", SideUsers],
  ["ri/global-line", SideGlobe],
  ["ep/reading", SideBookOpen],
  ["ri/time-line", SideClock],
  ["ri/folder-3-line", SideFolder],
  ["ri/robot-line", SideBot],
  ["ri/shield-keyhole-line", SideShieldCheck],
  ["ri/notification-3-line", SideBell],
  ["ri/file-list-3-line", SidePanelsTopLeft],
  ["ri/organization-chart", SideNetwork],
  ["ri/settings-3-line", SideSettings],
  ["ri/file-search-line", SideFileSearch],
  ["ri/code-box-line", SideCodeXml],
  ["ri/team-line", SideNetwork],
  ["ri/flow-chart", SideNetwork]
]);
