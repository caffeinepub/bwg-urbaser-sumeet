import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";

actor {
  type BinType = {
    name : Text;
    capacityLiters : Nat;
    description : Text;
    pricePerDay : Float;
  };

  module BinType {
    public func compare(binType1 : BinType, binType2 : BinType) : Order.Order {
      Text.compare(binType1.name, binType2.name);
    };
  };

  // Runtime data, persistent throughout deployment
  let binTypes = Map.empty<Text, BinType>();

  public shared ({ caller }) func addBinType(name : Text, capacityLiters : Nat, description : Text, pricePerDay : Float) : async () {
    if (binTypes.containsKey(name)) { Runtime.trap("Bin type already exists") };
    let binType : BinType = {
      name;
      capacityLiters;
      description;
      pricePerDay;
    };
    binTypes.add(name, binType);
  };

  public query ({ caller }) func getBinTypes() : async [BinType] {
    binTypes.values().toArray().sort();
  };

  public query ({ caller }) func calculateBins(totalWasteLiters : Nat) : async [(Text, Nat)] {
    let usedBins = Map.empty<Text, Nat>();
    var remaining = totalWasteLiters;

    func findBestFit(liters : Nat) : ?BinType {
      var best : ?BinType = null;
      for (bin in binTypes.values()) {
        switch (best, bin.capacityLiters <= liters) {
          case (null, true) { best := ?bin };
          case (?b, true) {
            if (bin.capacityLiters > b.capacityLiters) {
              best := ?bin;
            };
          };
          case (_, false) {};
        };
      };
      best;
    };

    while (remaining > 0) {
      switch (findBestFit(remaining)) {
        case (?bin) {
          let count = switch (usedBins.get(bin.name)) {
            case (null) { 0 };
            case (?val) { val };
          };
          usedBins.add(bin.name, count + 1);
          if (remaining < bin.capacityLiters) { remaining := 0 } else {
            remaining -= bin.capacityLiters;
          };
        };
        case (null) { Runtime.trap("Cannot fit remaining waste into available bins") };
      };
    };

    usedBins.toArray();
  };

  public shared ({ caller }) func clearBinTypes() : async () {
    binTypes.clear();
  };
};
