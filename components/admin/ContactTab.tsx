"use client";
import { Txt } from "./fields";
import type { TabProps } from "./types";

export default function ContactTab({ d, edit }: TabProps) {
  return (
    <>
      <Txt
        label="Shop heading"
        value={d.shop.title}
        onChange={(v) =>
          edit((x) => {
            x.shop.title = v;
          })
        }
      />
      <Txt
        label="Shop text"
        rows={2}
        value={d.shop.text}
        onChange={(v) =>
          edit((x) => {
            x.shop.text = v;
          })
        }
      />
      {(["address", "phone", "email", "site", "fb", "ig", "wa"] as const).map((k) => (
        <Txt
          key={k}
          label={
            {
              address: "Address (also moves the map)",
              phone: "Phone",
              email: "Email",
              site: "Website",
              fb: "Facebook link",
              ig: "Instagram link",
              wa: "WhatsApp link",
            }[k]
          }
          value={d.contact[k]}
          onChange={(v) =>
            edit((x) => {
              x.contact[k] = v;
            })
          }
        />
      ))}
      <Txt
        label="Footer line"
        value={d.footerNote}
        onChange={(v) =>
          edit((x) => {
            x.footerNote = v;
          })
        }
      />
    </>
  );
}
