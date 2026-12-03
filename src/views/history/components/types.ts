/** An entry in work.ts, education.ts or research.ts */
export interface HistoryItem {
  id: number,
  title: string,
  duration: string,
  position?: string,
  institution?: string,
  university?: string,
  address?: string,
  /** Short bullet points, each starting with a verb */
  description?: string[],
  icon?: string,
  file?: string,
  recommendation?: number,
  /** Tech used, shown as tags */
  skills?: string[],
  /** Portfolio project keys, linked from the card */
  projects?: string[],
  /** Id of another card on the History page, e.g. 'research-1' */
  related?: string,
  /** Shown as a small marker on the timeline instead of a card */
  milestone?: boolean,
  showAsLatest?: boolean,
}
