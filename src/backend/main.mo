import Int "mo:core/Int";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";

actor {
  var lastLogTime : Time.Time = Time.now();
  var heading : Text = "When was my last car ride?";

  public shared ({ caller }) func editHeading(newHeading : Text) : async () {
    if (newHeading.size() == 0) { Runtime.trap("Heading cannot be empty") };
    heading := newHeading;
  };

  public shared ({ caller }) func log() : async () {
    lastLogTime := Time.now();
  };

  public query ({ caller }) func getElapsedTime() : async Nat {
    let currentTime = Time.now();
    let timeDifference = currentTime - lastLogTime;
    if (timeDifference < 0) { 0 } else {
      (timeDifference / 1_000_000_000).toNat();
    };
  };

  public query ({ caller }) func getHeading() : async Text {
    heading;
  };
};
