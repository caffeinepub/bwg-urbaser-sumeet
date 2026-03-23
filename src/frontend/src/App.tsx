import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Droplets,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ----- Types -----
type BinType = "120L" | "240L" | "1100L";

interface BinSpec {
  wetCapacity: number;
  dryCapacity: number;
  volume: number;
  label: string;
}

const BIN_SPECS: Record<BinType, BinSpec> = {
  "120L": {
    wetCapacity: 18,
    dryCapacity: 14.4,
    volume: 120,
    label: "120L MGB",
  },
  "240L": {
    wetCapacity: 36,
    dryCapacity: 28.8,
    volume: 240,
    label: "240L MGB",
  },
  "1100L": {
    wetCapacity: 165,
    dryCapacity: 132,
    volume: 1100,
    label: "1100L HDPE",
  },
};

// ----- Animated Number -----
function AnimatedNumber({
  value,
  decimals = 0,
}: { value: number; decimals?: number }) {
  const [display, setDisplay] = useState(0);
  const prevValue = useRef(0);

  useEffect(() => {
    const start = prevValue.current;
    const end = value;
    const duration = 600;
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setDisplay(start + (end - start) * eased);
      if (progress < 1) requestAnimationFrame(update);
      else prevValue.current = end;
    };

    requestAnimationFrame(update);
  }, [value]);

  return <span>{display.toFixed(decimals)}</span>;
}

// ----- Header -----
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Bin Calculator", href: "#calculator" },
    { label: "Bin Types", href: "#bin-types" },
    { label: "Pro Tips", href: "#pro-tips" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-brand-green text-white">
              <Leaf className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                urbaser
              </div>
              <div className="text-sm font-bold text-brand-green-dark leading-none">
                BWG Portal
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={`nav.${link.label.toLowerCase().replace(" ", "_")}.link`}
                className="text-sm font-medium text-foreground/70 hover:text-brand-green transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Login + Mobile toggle */}
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              className="hidden md:flex bg-brand-green hover:bg-brand-green-dark text-white rounded-full px-5"
              data-ocid="nav.login.button"
            >
              Login
            </Button>
            <button
              className="md:hidden p-2 rounded text-foreground/70"
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.mobile_menu.toggle"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-border overflow-hidden"
          >
            <div className="px-4 py-3 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block py-2 text-sm font-medium text-foreground/70 hover:text-brand-green"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button
                size="sm"
                className="w-full bg-brand-green hover:bg-brand-green-dark text-white mt-2"
              >
                Login
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ----- Hero -----
function Hero() {
  return (
    <section
      id="home"
      className="pt-16 min-h-screen flex items-center"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.97 0.025 145) 0%, oklch(0.99 0.01 145) 50%, #ffffff 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <Badge className="bg-brand-mint text-brand-green border border-brand-green/20 mb-4 text-xs font-semibold uppercase tracking-widest">
            Bulk Waste Generator Program
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-5">
            Smart Waste Management for{" "}
            <span className="text-brand-green">Bulk Waste Generators</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            Calculate your bin requirements, understand bin types, and follow
            best practices for effective waste segregation in Chennai.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="bg-brand-green hover:bg-brand-green-dark text-white font-semibold px-8 rounded-full shadow-md"
              data-ocid="hero.calculator.primary_button"
            >
              <a href="#calculator">
                Calculate Your Bins <ChevronRight className="ml-1 w-4 h-4" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-brand-green text-brand-green hover:bg-brand-mint font-semibold px-8 rounded-full"
              data-ocid="hero.learn_more.secondary_button"
            >
              <a href="#bin-types">Learn More</a>
            </Button>
          </div>

          {/* Stats row */}
          <div className="mt-10 flex gap-8">
            {[
              { value: "3", label: "Bin Types" },
              { value: "200+", label: "Complexes Served" },
              { value: "24/7", label: "Collection Service" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-extrabold text-brand-green">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-elevated">
            <img
              src="/assets/uploads/WhatsApp-Image-2026-02-10-at-11.43.46-1.jpeg"
              alt="RFID-enabled waste collection truck"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/10 to-transparent" />
          </div>
          {/* Floating badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-card p-4 flex items-center gap-3"
          >
            <div className="w-10 h-10 bg-brand-mint rounded-full flex items-center justify-center">
              <Leaf className="w-5 h-5 text-brand-green" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">
                Chennai BWG Program
              </div>
              <div className="text-sm font-bold text-foreground">
                Urbaser Sumeet
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// ----- Bin Calculator -----
function BinCalculator() {
  const [wetPerHH, setWetPerHH] = useState(1);
  const [dryPerHH, setDryPerHH] = useState(1);
  const [numHH, setNumHH] = useState(50);
  const [binType, setBinType] = useState<BinType>("240L");
  const [results, setResults] = useState<{
    totalWet: number;
    totalDry: number;
    wetBins: number;
    dryBins: number;
    totalBins: number;
  } | null>(null);

  const calculate = () => {
    const spec = BIN_SPECS[binType];
    const totalWet = wetPerHH * numHH;
    const totalDry = dryPerHH * numHH;
    const wetBins = Math.ceil(totalWet / spec.wetCapacity);
    const dryBins = Math.ceil(totalDry / spec.dryCapacity);
    setResults({
      totalWet,
      totalDry,
      wetBins,
      dryBins,
      totalBins: wetBins + dryBins,
    });
  };

  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-brand-mint text-brand-green border-brand-green/20 mb-3 uppercase tracking-widest text-xs">
            Tool
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground uppercase tracking-tight">
            Interactive Bin Calculator
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Enter your community details to calculate the exact number of bins
            required for effective waste management.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="shadow-card border border-border h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-foreground">
                  <Calculator className="w-5 h-5 text-brand-green" />
                  Enter Your Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <Label
                    htmlFor="wet-waste"
                    className="text-sm font-semibold text-foreground"
                  >
                    Wet Waste per Household (kg/day)
                  </Label>
                  <Input
                    id="wet-waste"
                    type="number"
                    min={0.1}
                    step={0.1}
                    value={wetPerHH}
                    onChange={(e) =>
                      setWetPerHH(Number.parseFloat(e.target.value) || 0)
                    }
                    className="mt-1.5"
                    data-ocid="calculator.wet_waste.input"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Recommended: 0.5–1.5 kg/day
                  </p>
                </div>

                <div>
                  <Label
                    htmlFor="dry-waste"
                    className="text-sm font-semibold text-foreground"
                  >
                    Dry Waste per Household (kg/day)
                  </Label>
                  <Input
                    id="dry-waste"
                    type="number"
                    min={0.1}
                    step={0.1}
                    value={dryPerHH}
                    onChange={(e) =>
                      setDryPerHH(Number.parseFloat(e.target.value) || 0)
                    }
                    className="mt-1.5"
                    data-ocid="calculator.dry_waste.input"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Recommended: 0.3–1 kg/day
                  </p>
                </div>

                <div>
                  <Label
                    htmlFor="households"
                    className="text-sm font-semibold text-foreground"
                  >
                    Number of Households
                  </Label>
                  <Input
                    id="households"
                    type="number"
                    min={1}
                    value={numHH}
                    onChange={(e) =>
                      setNumHH(Number.parseInt(e.target.value) || 0)
                    }
                    className="mt-1.5"
                    data-ocid="calculator.households.input"
                  />
                </div>

                <div>
                  <Label className="text-sm font-semibold text-foreground block mb-2">
                    Select Bin Type
                  </Label>
                  <div className="flex gap-2 flex-wrap">
                    {(Object.keys(BIN_SPECS) as BinType[]).map((bt) => (
                      <button
                        key={bt}
                        type="button"
                        onClick={() => setBinType(bt)}
                        data-ocid={`calculator.bin_type_${bt.toLowerCase()}.toggle`}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                          binType === bt
                            ? "bg-brand-green text-white border-brand-green shadow-sm"
                            : "bg-white text-foreground border-border hover:border-brand-green hover:text-brand-green"
                        }`}
                      >
                        {BIN_SPECS[bt].label}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={calculate}
                  className="w-full bg-brand-green hover:bg-brand-green-dark text-white font-bold py-3 rounded-lg mt-2"
                  data-ocid="calculator.calculate.submit_button"
                >
                  Calculate Bin Requirements
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="h-full rounded-xl p-6 sm:p-8 flex flex-col justify-center min-h-[400px]"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.38 0.18 265) 0%, oklch(0.45 0.16 195) 50%, oklch(0.52 0.14 145) 100%)",
              }}
              data-ocid="calculator.results.panel"
            >
              {results ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={JSON.stringify(results)}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-white"
                  >
                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Calculation Results
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        {
                          label: "Total Wet Waste",
                          value: results.totalWet,
                          unit: "kg",
                          decimals: 1,
                        },
                        {
                          label: "Total Dry Waste",
                          value: results.totalDry,
                          unit: "kg",
                          decimals: 1,
                        },
                        {
                          label: "Wet Bins Required",
                          value: results.wetBins,
                          unit: "bins",
                          decimals: 0,
                        },
                        {
                          label: "Dry Bins Required",
                          value: results.dryBins,
                          unit: "bins",
                          decimals: 0,
                        },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="bg-white/10 rounded-lg p-4"
                        >
                          <div className="text-white/70 text-xs font-medium mb-1">
                            {item.label}
                          </div>
                          <div className="text-3xl font-extrabold">
                            <AnimatedNumber
                              value={item.value}
                              decimals={item.decimals}
                            />
                          </div>
                          <div className="text-white/60 text-xs mt-0.5">
                            {item.unit}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 bg-white/20 rounded-xl p-5 text-center border border-white/30">
                      <div className="text-white/80 text-sm font-medium mb-1">
                        Total Bins Required
                      </div>
                      <div className="text-6xl font-extrabold">
                        <AnimatedNumber
                          value={results.totalBins}
                          decimals={0}
                        />
                      </div>
                      <div className="text-white/60 text-sm mt-1">
                        {BIN_SPECS[binType].label} bins
                      </div>
                    </div>
                    <p className="text-white/60 text-xs mt-4 text-center">
                      Based on {numHH} households using{" "}
                      {BIN_SPECS[binType].label} bins
                    </p>
                  </motion.div>
                </AnimatePresence>
              ) : (
                <div className="text-center text-white/70">
                  <Calculator className="w-16 h-16 mx-auto mb-4 opacity-40" />
                  <p className="text-lg font-semibold">
                    Enter your details and click
                  </p>
                  <p className="text-sm">
                    "Calculate Bin Requirements" to see results
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ----- Bin Types -----
function BinTypes() {
  const bins = [
    {
      type: "120L MGB",
      subtitle: "Mobile Garbage Bin",
      image: "/assets/generated/bin-120l.dim_400x500.png",
      capacity: "120 Litres",
      wet: "~18 kg",
      dry: "~14.4 kg",
      dimensions: "480 × 550 × 940 mm",
      ideal: "Residential complexes up to 20 households",
      colors: "Green (wet) / Blue (dry)",
      badge: "Compact",
      badgeColor: "bg-emerald-100 text-emerald-700",
    },
    {
      type: "240L MGB",
      subtitle: "Mobile Garbage Bin",
      image: "/assets/generated/bin-240l.dim_400x500.png",
      capacity: "240 Litres",
      wet: "~36 kg",
      dry: "~28.8 kg",
      dimensions: "580 × 730 × 1070 mm",
      ideal: "Medium complexes, 20–60 households",
      colors: "Green (wet) / Blue (dry)",
      badge: "Popular",
      badgeColor: "bg-blue-100 text-blue-700",
    },
    {
      type: "1100L HDPE",
      subtitle: "Large Container",
      image: "/assets/generated/bin-1100l.dim_400x500.png",
      capacity: "1100 Litres",
      wet: "~165 kg",
      dry: "~132 kg",
      dimensions: "1370 × 1060 × 1440 mm",
      ideal: "Large complexes & commercial, 200+ households",
      colors: "Green",
      badge: "Heavy Duty",
      badgeColor: "bg-orange-100 text-orange-700",
    },
  ];

  return (
    <section
      id="bin-types"
      className="py-20"
      style={{ background: "oklch(0.97 0.015 145)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-white text-brand-green border-brand-green/20 mb-3 uppercase tracking-widest text-xs">
            Bins
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground uppercase tracking-tight">
            Bin Types &amp; Specifications
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Choose the right bin size for your community based on household
            count and waste generation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bins.map((bin, i) => (
            <motion.div
              key={bin.type}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`bin_types.item.${i + 1}`}
            >
              <Card className="bg-white shadow-card border border-border hover:shadow-elevated transition-shadow duration-300 overflow-hidden h-full">
                <div className="relative bg-gradient-to-b from-brand-mint to-white p-6 flex justify-center">
                  <img
                    src={bin.image}
                    alt={bin.type}
                    className="h-52 object-contain"
                  />
                  <span
                    className={`absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full ${bin.badgeColor}`}
                  >
                    {bin.badge}
                  </span>
                </div>
                <CardContent className="p-5">
                  <h3 className="text-lg font-extrabold text-foreground">
                    {bin.type}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">
                    {bin.subtitle}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Capacity</span>
                      <span className="font-semibold text-foreground">
                        {bin.capacity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Wet Waste</span>
                      <span className="font-semibold text-brand-green">
                        {bin.wet}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Dry Waste</span>
                      <span className="font-semibold text-blue-600">
                        {bin.dry}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Dimensions</span>
                      <span className="font-mono text-xs text-foreground">
                        {bin.dimensions}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <span className="text-muted-foreground text-xs">
                        Ideal For
                      </span>
                      <p className="text-xs font-medium text-foreground mt-0.5">
                        {bin.ideal}
                      </p>
                    </div>
                    <div className="pt-1">
                      <span className="text-xs text-muted-foreground">
                        Color:{" "}
                      </span>
                      <span className="text-xs font-medium text-foreground">
                        {bin.colors}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----- Pro Tips -----
function ProTips() {
  const tips = [
    {
      icon: <Droplets className="w-7 h-7" />,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      title: "Wet Waste (Green Bins)",
      body: "Kitchen scraps, food leftovers, vegetable peels, fruit waste, garden trimmings. Always drain excess liquid before disposal.",
      accent: "border-green-200",
    },
    {
      icon: <Package className="w-7 h-7" />,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      title: "Dry Waste (Blue Bins)",
      body: "Paper, cardboard, plastic bottles, glass, metal cans. Clean and dry before placing in the blue bin.",
      accent: "border-blue-200",
    },
    {
      icon: <AlertTriangle className="w-7 h-7" />,
      iconBg: "bg-orange-100",
      iconColor: "text-orange-600",
      title: "Hazardous Waste",
      body: "Batteries, medicines, chemicals, paint. Never mix with regular waste. Use designated hazardous waste collection points.",
      accent: "border-orange-200",
    },
    {
      icon: <CheckCircle2 className="w-7 h-7" />,
      iconBg: "bg-purple-100",
      iconColor: "text-purple-600",
      title: "Best Practices",
      body: "Segregate at source daily. Rinse containers before disposal. Flatten cardboard boxes to save space. Keep bin lids closed.",
      accent: "border-purple-200",
    },
  ];

  return (
    <section id="pro-tips" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <Badge className="bg-brand-mint text-brand-green border-brand-green/20 mb-3 uppercase tracking-widest text-xs">
            Tips
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground uppercase tracking-tight">
            Pro Tips for Effective Waste Segregation
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Follow these guidelines to ensure proper waste segregation and
            contribute to a cleaner Chennai.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {tips.map((tip, i) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              data-ocid={`pro_tips.item.${i + 1}`}
            >
              <Card
                className={`shadow-card border-l-4 ${tip.accent} hover:shadow-elevated transition-shadow duration-300 h-full`}
              >
                <CardContent className="p-6 flex gap-5">
                  <div
                    className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${tip.iconBg}`}
                  >
                    <span className={tip.iconColor}>{tip.icon}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-2">
                      {tip.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tip.body}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ----- Capacity Table -----
function CapacityTable() {
  const rows = [
    {
      type: "120L MGB",
      volume: "120 Litres",
      wet: "18 kg",
      dry: "14.4 kg",
      ideal: "Up to 20 households",
    },
    {
      type: "240L MGB",
      volume: "240 Litres",
      wet: "36 kg",
      dry: "28.8 kg",
      ideal: "20–60 households",
    },
    {
      type: "1100L HDPE",
      volume: "1100 Litres",
      wet: "165 kg",
      dry: "132 kg",
      ideal: "200+ households",
    },
  ];

  return (
    <section className="py-20" style={{ background: "oklch(0.97 0.015 145)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <Badge className="bg-white text-brand-green border-brand-green/20 mb-3 uppercase tracking-widest text-xs">
            Reference
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground uppercase tracking-tight">
            Bin Capacity Reference
          </h2>
          <p className="text-muted-foreground mt-3">
            Quick reference guide for bin capacities and ideal usage.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="shadow-card overflow-hidden">
            <Table data-ocid="capacity.table">
              <TableHeader>
                <TableRow className="bg-brand-green hover:bg-brand-green">
                  <TableHead className="text-white font-bold">
                    Bin Type
                  </TableHead>
                  <TableHead className="text-white font-bold">Volume</TableHead>
                  <TableHead className="text-white font-bold">
                    Wet Waste Capacity
                  </TableHead>
                  <TableHead className="text-white font-bold">
                    Dry Waste Capacity
                  </TableHead>
                  <TableHead className="text-white font-bold">
                    Ideal For
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rows.map((row, i) => (
                  <TableRow
                    key={row.type}
                    className={i % 2 === 0 ? "bg-white" : "bg-brand-mint/40"}
                    data-ocid={`capacity.row.${i + 1}`}
                  >
                    <TableCell className="font-bold text-foreground">
                      {row.type}
                    </TableCell>
                    <TableCell className="text-foreground">
                      {row.volume}
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold text-brand-green">
                        {row.wet}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold text-blue-600">
                        {row.dry}
                      </span>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {row.ideal}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

// ----- Footer -----
function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer id="contact">
      {/* Main footer */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-brand-green rounded-full flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs text-white/50 uppercase tracking-wide">
                  urbaser
                </div>
                <div className="text-sm font-bold text-white leading-none">
                  Sumeet
                </div>
              </div>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Sumeet Urban Services provides professional bulk waste management
              solutions to residential and commercial establishments in Chennai.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "#home" },
                { label: "Bin Calculator", href: "#calculator" },
                { label: "Bin Types", href: "#bin-types" },
                { label: "Pro Tips", href: "#pro-tips" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 hover:text-brand-green-light transition-colors flex items-center gap-1.5"
                    data-ocid={`footer.${link.label.toLowerCase().replace(" ", "_")}.link`}
                  >
                    <ChevronRight className="w-3 h-3" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white/80 mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {[
                "Wet Waste Collection",
                "Dry Waste Recycling",
                "Hazardous Waste Disposal",
                "Bulk Waste Management",
                "Compost Solutions",
              ].map((service) => (
                <li
                  key={service}
                  className="text-sm text-white/60 flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-brand-green-light" />
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Green contact bar */}
      <div className="bg-brand-green text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span className="text-white/90">
              Sumeet Urban Services (Chennai) II &amp; V Pvt. Ltd, 9th Floor,
              Prince Info City Phase 1, 286/1, Old Mahabalipuram Road,
              Kandanchavadi, Chennai - 600096
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 text-sm flex-shrink-0">
            <a
              href="tel:04469254440"
              className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
            >
              <Phone className="w-4 h-4" />
              044-69254440
            </a>
            <a
              href="mailto:info@urbasersumeet.com"
              className="flex items-center gap-1.5 hover:text-white/80 transition-colors"
            >
              <Mail className="w-4 h-4" />
              info@urbasersumeet.com
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-gray-950 text-white/50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <span>© 2020–{year} Urbaser Sumeet. All Rights Reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/80 transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ----- App -----
export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <BinCalculator />
        <BinTypes />
        <ProTips />
        <CapacityTable />
      </main>
      <Footer />
    </div>
  );
}
