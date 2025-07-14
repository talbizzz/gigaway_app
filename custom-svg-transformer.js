const { transform } = require('@svgr/core');
const fs = require('fs');

const svgrConfig = {
  native: true,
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

module.exports = {
  transform: ({ src, filename, options }) => {
    return transform(src, svgrConfig, { filePath: filename });
  }
};
