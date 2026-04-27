import type { IconType } from "react-icons";
import {
  MdDashboard,
  MdAssignment,
  MdBarChart,
  MdMap,
  MdPeople,
  MdSettings,
  MdAssessment,
  MdTrackChanges,
  MdLocationCity,
  MdDownload,
  MdManageAccounts,
  MdHistory,
  MdFolder,
  MdDescription,
  MdOutlineGavel,
  MdOutlineVerified,
  MdOutlineMonitorHeart,
  MdOutlinePlace,
  MdOutlineGroups,
} from "react-icons/md";

const iconRegistry: Record<string, IconType> = {
  dashboard: MdDashboard,
  assignment: MdAssignment,
  chart: MdBarChart,
  map: MdMap,
  people: MdPeople,
  settings: MdSettings,
  assessment: MdAssessment,
  tracking: MdTrackChanges,
  city: MdLocationCity,
  download: MdDownload,
  manage: MdManageAccounts,
  history: MdHistory,
  folder: MdFolder,
  document: MdDescription,
  gavel: MdOutlineGavel,
  verified: MdOutlineVerified,
  monitor: MdOutlineMonitorHeart,
  place: MdOutlinePlace,
  groups: MdOutlineGroups,
};

export function getIcon(name: string): IconType | undefined {
  return iconRegistry[name];
}
