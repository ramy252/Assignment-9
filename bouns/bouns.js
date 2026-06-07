
var longestCommonPrefix = function (strs) {
  let prefix = "";
  for (let i = 0; i < strs.length - 1; i++) {
    for (let j = 0; j < strs[i].length; j++) {
      if (strs[i][j] === strs[i + 1][j]) {
        prefix += strs[i][j];
      } else {
        break;
      }
    }
  }
  return prefix;
};
