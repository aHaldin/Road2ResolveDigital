type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | { [key: string]: boolean }
  | ClassValue[];

function resolveClassName(value: ClassValue, classes: string[]) {
  if (!value) return;

  if (typeof value === "string" || typeof value === "number") {
    classes.push(String(value));
    return;
  }

  if (Array.isArray(value)) {
    value.forEach((item) => resolveClassName(item, classes));
    return;
  }

  if (typeof value === "object") {
    Object.entries(value).forEach(([key, enabled]) => {
      if (enabled) classes.push(key);
    });
  }
}

export function cn(...inputs: ClassValue[]) {
  const classes: string[] = [];
  inputs.forEach((input) => resolveClassName(input, classes));
  return classes.join(" ");
}
