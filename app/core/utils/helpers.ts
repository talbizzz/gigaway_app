// Add alpha to hex color
export const hexWithOpacity = (hexColor: string, opacity: number) => {
  var _opacity = Math.round(Math.min(Math.max(opacity, 0), 1) * 255);
  return hexColor + _opacity.toString(16).toUpperCase();
};

// Set nested property of object
export const setNestedProperty = (obj: any, path: string, value: any): any => {
  const [head, ...rest] = path.split(".");

  return {
    ...obj,
    [head]: rest?.length
      ? setNestedProperty(obj[head], rest.join("."), value)
      : value,
  };
};

export const secondsToTime = (seconds: number) => {
  if (isNaN(seconds)) {
    return "00:00";
  }
  const date = new Date(0);
  date.setSeconds(seconds);
  return date.toISOString().slice(14, 19);
};

export const valueExists = (value: string | number | undefined) => {
  return value !== undefined && value !== null && value !== "";
};
