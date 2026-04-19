import List "mo:core/List";
import Types "../types/catalog";

module {
  public func listProducts(products : List.List<Types.Product>) : [Types.Product] {
    products.toArray();
  };

  public func getProduct(products : List.List<Types.Product>, id : Types.ProductId) : ?Types.Product {
    products.find(func(p) { p.id == id });
  };

  public func addProduct(products : List.List<Types.Product>, nextId : Nat, input : Types.ProductInput) : Types.ProductId {
    let product : Types.Product = {
      id = nextId;
      name = input.name;
      color = input.color;
      voltageRating = input.voltageRating;
      temperatureRange = input.temperatureRange;
      width = input.width;
      materialComposition = input.materialComposition;
      certifications = input.certifications;
      useCases = input.useCases;
      description = input.description;
    };
    products.add(product);
    nextId;
  };

  public func updateProduct(products : List.List<Types.Product>, id : Types.ProductId, input : Types.ProductInput) : Bool {
    switch (products.findIndex(func(p) { p.id == id })) {
      case null false;
      case (?idx) {
        let existing = products.at(idx);
        products.put(idx, { existing with
          name = input.name;
          color = input.color;
          voltageRating = input.voltageRating;
          temperatureRange = input.temperatureRange;
          width = input.width;
          materialComposition = input.materialComposition;
          certifications = input.certifications;
          useCases = input.useCases;
          description = input.description;
        });
        true;
      };
    };
  };

  public func deleteProduct(products : List.List<Types.Product>, id : Types.ProductId) : Bool {
    switch (products.findIndex(func(p) { p.id == id })) {
      case null false;
      case (?idx) {
        // Shift remaining elements by rebuilding via filter
        let filtered = products.filter(func(p) { p.id != id });
        products.clear();
        products.append(filtered);
        true;
      };
    };
  };

  // Seed sample PVC electrical tape products
  public func seedProducts(products : List.List<Types.Product>, counter : { var value : Nat }) {
    if (products.size() > 0) return; // Already seeded

    let samples : [Types.ProductInput] = [
      {
        name = "Pollymoon Pro-Grade Black PVC Tape";
        color = "Black";
        voltageRating = "600V";
        temperatureRange = "-10°C to +80°C";
        width = "19mm";
        materialComposition = "PVC backing with rubber adhesive";
        certifications = ["UL 510", "CSA", "CE"];
        useCases = ["General electrical insulation", "Wire bundling", "Cable harnessing"];
        description = "Heavy-duty black PVC electrical tape engineered for professional electrical insulation. Features superior adhesion and conformability for tight wraps around irregular surfaces.";
      },
      {
        name = "Pollymoon Heavy-Duty Red PVC Tape";
        color = "Red";
        voltageRating = "600V";
        temperatureRange = "-10°C to +80°C";
        width = "19mm";
        materialComposition = "PVC backing with rubber adhesive";
        certifications = ["UL 510", "CE"];
        useCases = ["Phase identification", "Electrical insulation", "Color coding"];
        description = "Bright red PVC tape ideal for phase identification and color coding in industrial electrical installations. Provides reliable insulation and excellent moisture resistance.";
      },
      {
        name = "Pollymoon Heavy-Duty Blue PVC Tape";
        color = "Blue";
        voltageRating = "600V";
        temperatureRange = "-10°C to +80°C";
        width = "19mm";
        materialComposition = "PVC backing with rubber adhesive";
        certifications = ["UL 510", "CE"];
        useCases = ["Phase identification", "Electrical insulation", "Color coding"];
        description = "Professional blue PVC tape for neutral phase marking and color-coded wiring systems. Resistant to abrasion, moisture, and common chemicals found in industrial environments.";
      },
      {
        name = "Pollymoon Wide-Width White PVC Tape";
        color = "White";
        voltageRating = "600V";
        temperatureRange = "-10°C to +80°C";
        width = "25mm";
        materialComposition = "PVC backing with rubber adhesive";
        certifications = ["UL 510", "RoHS"];
        useCases = ["Labeling", "Electrical insulation", "Surface protection"];
        description = "Wide-format white PVC tape offering a clean surface for labeling and marking. Excellent printability and long-term legibility in both indoor and controlled outdoor applications.";
      },
      {
        name = "Pollymoon High-Temperature Yellow PVC Tape";
        color = "Yellow";
        voltageRating = "1000V";
        temperatureRange = "-20°C to +105°C";
        width = "19mm";
        materialComposition = "High-grade PVC backing with silicone adhesive";
        certifications = ["UL 510", "VDE", "CE", "RoHS"];
        useCases = ["High-voltage insulation", "Motor winding", "Transformer applications"];
        description = "Premium yellow PVC tape rated for high-voltage applications up to 1000V. Features advanced silicone adhesive for reliable bonding at elevated temperatures, suitable for motor windings and transformer insulation.";
      },
      {
        name = "Pollymoon Green PVC Safety Tape";
        color = "Green";
        voltageRating = "600V";
        temperatureRange = "-10°C to +80°C";
        width = "19mm";
        materialComposition = "PVC backing with rubber adhesive";
        certifications = ["UL 510", "CE", "RoHS"];
        useCases = ["Earth/ground wire identification", "Safety marking", "Color coding"];
        description = "Standard green PVC tape for earth and ground conductor identification. Complies with IEC 60446 color coding standards for protective earth conductors in electrical installations.";
      },
      {
        name = "Pollymoon Orange High-Visibility PVC Tape";
        color = "Orange";
        voltageRating = "600V";
        temperatureRange = "-10°C to +80°C";
        width = "25mm";
        materialComposition = "PVC backing with acrylic adhesive";
        certifications = ["UL 510", "CE"];
        useCases = ["Hazard marking", "Cable identification", "Safety demarcation"];
        description = "High-visibility orange PVC tape for hazard marking and safety demarcation in industrial facilities. The wide 25mm format ensures excellent visibility and quick identification of critical cables and conduits.";
      },
      {
        name = "Pollymoon Flame-Retardant Black PVC Tape";
        color = "Black";
        voltageRating = "600V";
        temperatureRange = "-10°C to +105°C";
        width = "19mm";
        materialComposition = "Flame-retardant PVC backing with rubber adhesive";
        certifications = ["UL 510", "IEC 60454", "CSA", "CE", "RoHS"];
        useCases = ["Fire-rated installations", "Panel wiring", "Data center cabling", "Building automation"];
        description = "Flame-retardant PVC tape meeting IEC 60454 standards for use in fire-rated electrical installations. Self-extinguishing formulation provides added safety in panels, data centers, and building automation systems.";
      },
    ];

    for (sample in samples.values()) {
      let id = counter.value;
      let product : Types.Product = {
        id;
        name = sample.name;
        color = sample.color;
        voltageRating = sample.voltageRating;
        temperatureRange = sample.temperatureRange;
        width = sample.width;
        materialComposition = sample.materialComposition;
        certifications = sample.certifications;
        useCases = sample.useCases;
        description = sample.description;
      };
      products.add(product);
      counter.value += 1;
    };
  };
};
