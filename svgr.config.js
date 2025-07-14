module.exports = {
  replaceAttrValues: {
    'white': '#fff',
    '#fff': '{props.primary}',
    '#f00': '{props.secondary}'
  },
  svgProps: {
    width: '{props.width}',
    height: '{props.height}',
  }
};
