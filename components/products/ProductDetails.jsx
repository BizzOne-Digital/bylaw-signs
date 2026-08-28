"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import Button from "@/components/ui/Button";
import { sizeOptions, materialOptions } from "@/data/products";

export default function ProductDetails({ product }) {
  const [size, setSize] = useState(sizeOptions[1]);
  const [material, setMaterial] = useState(materialOptions[0]);
  const [quantity, setQuantity] = useState(1);
  const [wording, setWording] = useState("");

  const quoteHref = `/contact?product=${encodeURIComponent(
    product.title
  )}&size=${encodeURIComponent(size)}&material=${encodeURIComponent(
    material
  )}&quantity=${quantity}`;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-red">
          {product.category}
        </span>
        <h1 className="text-3xl font-extrabold text-navy tracking-tight mt-2 leading-tight">
          {product.title}
        </h1>
        <p className="text-base text-text/70 leading-relaxed mt-4">
          {product.description}
        </p>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-bold text-navy mb-1">Size</legend>
        <div className="flex flex-wrap gap-2">
          {sizeOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setSize(opt)}
              aria-pressed={size === opt}
              className={`rounded-md px-4 py-2 text-sm font-semibold border transition-colors ${
                size === opt
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-navy border-border hover:border-navy"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="text-sm font-bold text-navy mb-1">Material</legend>
        <div className="flex flex-wrap gap-2">
          {materialOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => setMaterial(opt)}
              aria-pressed={material === opt}
              className={`rounded-md px-4 py-2 text-sm font-semibold border transition-colors ${
                material === opt
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-navy border-border hover:border-navy"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="quantity" className="text-sm font-bold text-navy">
          Quantity
        </label>
        <div className="flex items-center gap-3 w-fit border border-border rounded-md">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="p-3 text-navy hover:text-red"
          >
            <Minus size={16} aria-hidden="true" />
          </button>
          <span id="quantity" className="w-8 text-center font-semibold text-navy">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="p-3 text-navy hover:text-red"
          >
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="wording" className="text-sm font-bold text-navy">
          Custom Wording (optional)
        </label>
        <textarea
          id="wording"
          rows={3}
          value={wording}
          onChange={(e) => setWording(e.target.value)}
          placeholder="Add any custom text or layout notes for this sign"
          className="rounded-md border border-border bg-white p-3 text-sm focus:outline-none focus:border-navy resize-none"
        />
      </div>

      <Button href={quoteHref} variant="primary" className="w-full sm:w-fit">
        Request a Quote
      </Button>
      <p className="text-xs text-text/50">
        Pricing is provided by quote based on size, material and quantity.
      </p>
    </div>
  );
}
