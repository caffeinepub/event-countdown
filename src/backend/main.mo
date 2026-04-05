import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type CountdownEvent = {
    id : Nat;
    name : Text;
    targetTime : Int;
  };

  let events = Map.empty<Nat, CountdownEvent>();
  var nextId = 0;

  public shared ({ caller }) func addEvent(name : Text, targetTime : Int) : async Nat {
    let id = nextId;
    let event : CountdownEvent = {
      id;
      name;
      targetTime;
    };
    events.add(id, event);
    nextId += 1;
    id;
  };

  public query ({ caller }) func getEvent(id : Nat) : async CountdownEvent {
    switch (events.get(id)) {
      case (null) { Runtime.trap("Event does not exist") };
      case (?event) { event };
    };
  };

  public query ({ caller }) func getEvents() : async [CountdownEvent] {
    events.values().toArray();
  };

  public shared ({ caller }) func deleteEvent(id : Nat) : async () {
    if (events.containsKey(id)) {
      events.remove(id);
    } else {
      Runtime.trap("Event does not exist");
    };
  };
};
