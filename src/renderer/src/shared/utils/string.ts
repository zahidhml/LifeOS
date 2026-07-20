/**
 * Common string manipulation utilities.
 */
export const truncate = (str: string, length: number): string => {
  if (!str || str.length <= length) return str;
  return `${str.substring(0, length)}...`;
};

export const capitalize = (str: string): string => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};
