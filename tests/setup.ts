// jsdom has no top layer or native dialog behaviour. Browser tests cover those.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
  this.querySelector<HTMLButtonElement>("button")?.focus();
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new Event("close"));
};
Object.defineProperty(globalThis, "IS_REACT_ACT_ENVIRONMENT", {
  configurable: true,
  writable: true,
  value: true,
});
