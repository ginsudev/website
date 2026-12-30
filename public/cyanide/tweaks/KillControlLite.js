// @param: switch | enabled | Swipe Down to Close All | true

// KillControl Lite, for Cyanide's QuickLoader on iOS 27.
// Drag down on a card in the app switcher to close every app, except for Cyanide and LiveContainer.
// A respring removes it.
//
// Scripts can't add code to SpringBoard, so this prepares calls to code that's already there, and has a gesture make them.
(() => {
  // MARK: - Settings

  // Twice as far as the finger has to move, in points, as iOS only needs half of this.
  // 470 closes the apps when the card has moved down by about 15% of its height. KillControl's 20% would be 670.
  const DRAG_DISTANCE = 470;

  // Closing Cyanide while a script is on can restart the phone, so apps with these in their bundle ID are left open.
  const PROTECTED = ["cyanide", "livecontainer"];

  // In milliseconds. QuickLoader stops scripts after 15 seconds.
  const TIME_LIMIT = 10000;

  // MARK: - Objects in SpringBoard

  const startedAt = Date.now();
  const print = (message) => log("[KillControlLite] " + message);
  const call = r_msg2;
  const callOnMain = r_msg2_main; // Slower, but needed for anything that isn't thread-safe.
  const sel = r_sel;

  const isNil = (object) => !object || /^0x0*$/.test(object);
  function need(object, name) {
    if (isNil(object)) throw new Error(name + " isn't available on this iOS version");
    return object;
  }

  /// What the script made. It's all released at the end, so anything needed for longer has to be saved.
  const made = [];
  function own(object, name) {
    made.push(need(object, name));
    return object;
  }
  const releaseMade = () => made.splice(0).forEach((object) => call(object, "release"));

  const cls = (name) => need(r_class(name), name);
  const text = (string) => own(r_nsstr(string), "NSString");
  const make = (name, init = "init", ...args) => own(callOnMain(call(cls(name), "alloc"), init, ...args), name);

  /// Calls each method on the result of the one before.
  const follow = (object, ...methods) => methods.reduce((result, method) => need(callOnMain(result, method), method), object);

  /// A call for later. It keeps its target, argument and result alive.
  const prepare = (target, method, argument = 0) =>
    own(call(call(cls("NSInvocationOperation"), "alloc"), "initWithTarget:selector:object:", target, sel(method), argument), method);
  const invocation = (prepared) => call(prepared, "invocation");

  /// Makes a call now. Without this, SpringBoard could free the result before the script uses it.
  function fetch(target, method, argument) {
    const prepared = prepare(target, method, argument);
    callOnMain(prepared, "start");
    return need(call(prepared, "result"), method);
  }

  // MARK: - Saved objects

  // Kept until a respring, so that running the script again can replace them.
  const saved = follow(cls("NSThread"), "mainThread", "threadDictionary");
  const key = (name) => text("ginsu.killcontrol-lite." + name);

  function save(name, object) {
    callOnMain(saved, "setObject:forKey:", object, key(name));
    return object;
  }

  function removeSaved() {
    ["gesture", "tap"].forEach((name) => {
      const gesture = callOnMain(saved, "objectForKey:", key(name));
      if (!isNil(gesture)) callOnMain(callOnMain(gesture, "view"), "removeGestureRecognizer:", gesture);
    });
    ["gesture", "tap", "delegate", "haptic", "close-all", "turn-on", "turn-off"]
      .forEach((name) => callOnMain(saved, "removeObjectForKey:", key(name)));
  }

  // MARK: - Closing apps

  function findBundleIDs() {
    const rules = ["hasHiddenTag == NO", ...PROTECTED.map((name) => `NOT (bundleIdentifier CONTAINS[c] '${name}')`)];
    const filter = fetch(cls("NSPredicate"), "predicateWithFormat:", text(rules.join(" AND ")));
    const installed = fetch(follow(cls("SBApplicationController"), "sharedInstance"), "allInstalledApplications");

    const apps = make("NSMutableArray");
    callOnMain(apps, "addObjectsFromArray:", installed);
    callOnMain(apps, "filterUsingPredicate:", filter);
    return fetch(apps, "valueForKey:", text("bundleIdentifier"));
  }

  /// One call that closes every app. This is the slow part, so it does as little as possible for each one.
  function prepareCloseAll() {
    const switcher = follow(cls("SBMainSwitcherControllerCoordinator"), "sharedInstanceIfExists");
    const bundleIDs = findBundleIDs();
    const total = parseInt(call(bundleIDs, "count"), 16);

    const closeCalls = make("NSMutableArray");
    let added = 0;
    while (added < total && Date.now() - startedAt < TIME_LIMIT) {
      const bundleID = call(bundleIDs, "objectAtIndex:", added);
      call(closeCalls, "addObject:", prepare(switcher, "_deleteAppLayoutsMatchingBundleIdentifier:", bundleID));
      added++;
    }
    print(`Dragging down can close ${added} of ${total} apps.`);
    return prepare(fetch(closeCalls, "valueForKey:", text("invocation")), "makeObjectsPerformSelector:", sel("invoke"));
  }

  // MARK: - Gesture

  function addGesture() {
    const view = follow(cls("UIApplication"), "sharedApplication", "embeddedDisplayWindowScene", "switcherController", "contentViewController", "view");
    const closeAll = save("close-all", prepareCloseAll());
    const haptic = save("haptic", make("UIImpactFeedbackGenerator", "initWithStyle:", 1)); // Medium

    // UIKit's only class that simply lets two gestures work at once. Otherwise, the card's own gesture always wins.
    const delegate = save("delegate", make("UIDebuggingInformationOverlayInvokeGestureHandler"));

    // Swipes are normally short and quick. These hidden limits make it go by distance instead.
    const gesture = save("gesture", make("UISwipeGestureRecognizer", "initWithTarget:action:", haptic, sel("impactOccurred")));
    const limits = {
      _minimumPrimaryMovement: DRAG_DISTANCE,
      _maximumSecondaryMovement: 150, // Sideways
      _maximumOppositeMovement: 1000000, // Otherwise, moving up even slightly cancels it.
      _maximumDuration: 1000000,
      _rateOfMinimumMovementDecay: 0, // Otherwise, these distances get shorter over time.
      _rateOfMaximumMovementDecay: 0,
    };
    Object.keys(limits).forEach((name) => callOnMain(gesture, "setValue:forKey:", text(String(limits[name])), text(name)));
    callOnMain(gesture, "addTarget:action:", invocation(closeAll), sel("invoke"));
    callOnMain(gesture, "setDirection:", 8); // Down
    callOnMain(gesture, "setDelegate:", delegate);
    callOnMain(gesture, "setEnabled:", 0);

    // SpringBoard also gets touches while an app is opening, so scrolling too soon would close everything.
    // To avoid that, the gesture is only on while the switcher is open.
    const turnOn = save("turn-on", prepare(gesture, "setEnabled:", 1));
    const turnOff = save("turn-off", prepare(gesture, "setEnabled:", 0));
    observe("SBUIAppSwitcherWillRevealNotification", turnOn);
    observe("SBUIAppSwitcherObscuredNotification", turnOff);

    // That last one comes half a second after an app is chosen, so tapping a card turns it off too.
    const tap = save("tap", make("UITapGestureRecognizer", "initWithTarget:action:", invocation(turnOff), sel("invoke")));
    callOnMain(tap, "setCancelsTouchesInView:", 0);
    callOnMain(tap, "setDelegate:", delegate);

    callOnMain(view, "addGestureRecognizer:", gesture);
    callOnMain(view, "addGestureRecognizer:", tap);
  }

  function observe(notification, prepared) {
    const center = follow(cls("NSNotificationCenter"), "defaultCenter");
    callOnMain(center, "addObserver:selector:name:object:", invocation(prepared), sel("invoke"), text(notification), 0);
  }

  // MARK: - Run

  removeSaved();
  try {
    const isEnabled = r_pref_bool("enabled");
    if (isEnabled) addGesture();
    print(`${isEnabled ? "On" : "Off"}. Took ${((Date.now() - startedAt) / 1000).toFixed(1)}s.`);
  } catch (error) {
    releaseMade();
    removeSaved();
    print("Failed: " + error.message);
  }
  releaseMade();
})();
