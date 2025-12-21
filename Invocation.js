function track(fn) {
  let invocations = 0;
  let instances = 0;

  function wrapper() {
    invocations++;

    if (this instanceof wrapper) {
      instances++;
    }

    return fn.apply(this, arguments);
  }

  wrapper.getCount = function () {
    return {
      invocations,
      instances
    };
  };

  return wrapper;
}
function Demo() {}

const TrackedDemo = track(Demo);

TrackedDemo();
TrackedDemo();

new TrackedDemo();
new TrackedDemo();

console.log(TrackedDemo.getCount());
