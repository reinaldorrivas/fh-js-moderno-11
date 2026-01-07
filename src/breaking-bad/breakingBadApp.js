/**
 *
 * @param {string} elementName
 */
export const BreakingBadApp = (elementName) => {
  const element = document.querySelector(elementName);

  element.innerHTML = /* html */`
    <h2>Loading...</h2>
  `
};
