import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { craftImages } from "@/lib/home-content";
import { cn } from "@/lib/utils";

/**
 * Figma 699:3190 (heading) + 699:3205 (artisan strip) + 699:3210 (CTA).
 *
 * The heading sits in the 1132 content column; the strip is full-bleed 1280
 * with four equal 320x200 tiles and no gaps. Spacing between the three blocks
 * comes from their absolute positions in the frame: 31px then 32px.
 *
 * ASSETS PENDING — the four strip photographs (699:3206–3209) could not be
 * exported because the Figma account hit its Starter-plan MCP call limit.
 * Geometry, order and alt text come from layer metadata captured beforehand.
 * Add the files under public/images/craft/ and set `image` in `craftImages`.
 * Do not substitute stock or generated photography.
 */

/**
 * UNCONFIRMED — the CTA colour was never read from Figma (the call limit was
 * reached first). `gold-600` is an inference: this block shares the section
 * eyebrow's exact type spec (10.5px / 2.31px tracking), so it likely shares its
 * colour too. Verify against node 699:3211 and change this one constant.
 *
 * Everything else in this section is measured, not inferred.
 */
const CTA_COLOR_UNCONFIRMED = "text-gold-600 hover:text-gold-700";
export function Craftsmanship() {
  return (
    <section>
      <div className="content-container">
        <SectionHeading
          eyebrow="The Craftsmanship"
          title="Made by Hand. Worn with Pride."
          paddingTop={60}
          ornament={{ src: "/ornaments/divider-craft.svg", height: 78.273 }}
        />
      </div>

      <div className="flex pt-[31px]">
        {craftImages.map((item) => (
          <div key={item.alt} className="relative h-[200px] flex-1">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="320px"
                className="object-cover object-center"
              />
            ) : (
              <div
                role="img"
                aria-label={`${item.alt} — image pending`}
                className="size-full bg-sand-150"
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-[32px]">
        <Link
          href="/craftsmanship"
          className={cn(
            "text-center text-[10.5px] leading-[15px] tracking-[2.31px] whitespace-pre uppercase transition-colors",
            CTA_COLOR_UNCONFIRMED,
          )}
        >
          {"EXPLORE OUR CRAFT  ⟶"}
        </Link>
      </div>
    </section>
  );
}
