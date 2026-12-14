/**
 * Reloads the current CMS page.
 *
 * Kept in its own module so tests can replace it: jsdom does not allow
 * window.location or its methods to be redefined.
 */
const reloadPage = () => {
  window.location.reload();
};

export default reloadPage;
