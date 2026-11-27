"use client";
import { useEffect, useState } from "react";
// import JumpingButtons from "../common/jumping-buttons";
import renderImg from "@/imgImport";
// import ContactForm from "../common/contact-us-form";
import BottomFooter from "./bottom-footer";
import renderSvg from "@/svgImport";
import { usePathname } from "next/navigation";
// import { tree } from "next/dist/build/templates/app-page";
import FooterIcon from "./fotterIcon";
import Link from "next/link";
import { MapPin, Navigation } from "lucide-react";
import Image from "next/image";
import { CallLineRow, ContactAction } from "../common/contact-actions";
import ContactCard, { ContactDivider, ContactEmail } from "./contact-card";
import { CALL_LINES, SUPPORT_LINE, whatsappMessageForPath } from "@/lib/contact";

const Footer = () => {
  const route = [
    "home",
    "peecee",
    "roboki",
    "zing",
    "crawl_e",
    "klaw_b",
    "plode",
    "products",
    "partner",
  ];
  const iconColor = [
    "#BBA5FE",
    "#B3A61A",
    "#B3A61A",
    "#A5E8FE",
    "#A5E8FE",
    "#1AB374",
    "#BBA5FE",
    "#BBA5FE",
    "#BBA5FE",
  ];

  const social_share = [
    { name: "twitterIcon", link: "https://twitter.com/YuduRobotics/" },
    {
      name: "linkedInIcon",
      link: "https://www.linkedin.com/company/yudurobotics/posts/?feedView=all",
    },
    // { name: "fbIcon", link: "" },
    { name: "instaIcon", link: "https://www.instagram.com/yudurobotics/" },
    { name: "ytIcon", link: "https://www.youtube.com/@YuduRobotics" },
    // { name: "googleIcon", link: "" },
  ];
  const pathname = usePathname();
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(`${window.location.origin}${pathname}`);
    }
  }, [pathname]);
  const lastSegment = currentUrl.split("/").pop() || "-1";

  const index =
    route.indexOf(lastSegment) !== -1 ? route.indexOf(lastSegment) : -1;

  // const ishorizontal: string = "true";
  // let text1: string = "I'm here to";
  // let text2: string = "Join Forces";
  // let bgColor: string = "#2CF7A4";
  // let textColor: string = "#0A4029";

  interface Style {
    bgColor: string;
    textColor: string;
  }

  const styles: Record<number, Style> = {
    0: { bgColor: "#2CF7A4", textColor: "#0A4029" },
    1: { bgColor: "#602CF7", textColor: "#FAF9FE" },
    2: { bgColor: "#602CF7", textColor: "#FAF9FE" },
    3: { bgColor: "#F72D3E", textColor: "#FEF9F9" },
    4: { bgColor: "#F72D3E", textColor: "#FEF9F9" },
    5: { bgColor: "#F7812D", textColor: "#FEFBF9" },
    6: { bgColor: "#2CF7A4", textColor: "#0A4029" },
    7: { bgColor: "#2CF7A4", textColor: "#0A4029" },
    8: { bgColor: "#2CF7A4", textColor: "#0A4029" },
  };
  const accent = iconColor[index] ?? "currentColor";

  if (index in styles) {
    // const { bgColor: newBgColor, textColor: newTextColor } = styles[index];
    // bgColor = newBgColor;
    // textColor = newTextColor;
    // text1 = "I'm Ready to";
    // text2 = "Join Forces";
  }

  return (
    <div className="text-primary-foreground flex flex-col justify-around">
      {/* First Section */}
      {/* <div className="flex flex-col space-y-16 lg:flex-row lg:justify-between">
        <div className="flex flex-col justify-center text-start items-center lg:items-start lg:text-start">
          <h1 className="font-cobaltRidge text-4xl lg:text-6xl">
            Ready to Innovate Together?
          </h1>
          <h1 className=" py-4 opacity-70 font-tthoves">
            Partner with us and drive the future of robotics.
          </h1>
        </div>
        <div className="flex">
          {index !== -1 && (
            <JumpingButtons
              ishorizontal={ishorizontal}
              text1={text1}
              text2={text2}
              bgColor={bgColor}
              textColor={textColor}
              link="/partner"
            />
          )}
        </div>
      </div> */}
      {/* Contact us Section */}
      <div id="footer-contact-form-component" className="scroll-mt-24 py-20">
        <div className="flex flex-col  lg:items-start">
          <h1 className="font-tthoves">Contact us</h1>

          <h1 className="font-cobaltRidge text-3xl lg:text-4xl ">
            Chat to our friendly team
          </h1>
          <h1 className="font-tthoves py-4 opacity-70">
            The fastest way to reach us is a call or WhatsApp message to our
            sales team.
          </h1>
        </div>

        <div
          id="footer-map"
          className="flex flex-col gap-4 pt-8 lg:pt-12 xl:flex-row xl:items-stretch"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:w-[58%]">
            <ContactCard
              icon={<FooterIcon iconType="phone" color={accent} />}
              title="Sales"
              description="Orders, bulk and school enquiries."
            >
              <ContactEmail email="business@yudurobotics.com" />
              <ContactDivider />
              <CallLineRow
                line={CALL_LINES.primary}
                caption="Call our sales team"
                source="footer-call-primary"
                tone="inherit"
              />
              <CallLineRow
                line={CALL_LINES.secondary}
                caption="Not reachable? Try this number"
                source="footer-call-secondary"
                tone="inherit"
              />
            </ContactCard>
            <ContactCard
              icon={<FooterIcon iconType="livechat" color={accent} />}
              title="WhatsApp"
              description="The quickest way to reach us for quotes, demos and orders."
            >
              <ContactAction
                channel="whatsapp"
                source="footer-live-chat"
                label="Chat on WhatsApp"
                message={whatsappMessageForPath(pathname)}
                className="w-full"
              />
              <span className="text-xs font-tthoves opacity-70">
                Opens WhatsApp with your message ready to send.
              </span>
            </ContactCard>
            <ContactCard
              icon={<FooterIcon iconType="mail" color={accent} />}
              title="Technical Support"
              description="Help with your products, setup and warranty."
            >
              <ContactEmail email="support@yudurobotics.com" />
              <ContactDivider />
              <CallLineRow
                line={SUPPORT_LINE}
                caption="Call support"
                source="footer-call-support"
                tone="inherit"
              />
            </ContactCard>
            <ContactCard
              icon={<MapPin color={accent} className="h-5 w-5" />}
              title="Visit us"
              description="Come say hello at our office in Electronic City, Bengaluru."
            >
              <div className="flex flex-col font-tthoves-medium">
                <span>Monday to Friday</span>
                <span className="opacity-70 font-tthoves">
                  9:00 AM to 6:00 PM
                </span>
              </div>
              <ContactDivider />
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Yudu+Robotics%2C+Electronic+City%2C+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-fit items-center gap-2 rounded-full border border-current px-4 text-sm font-tthoves-medium hover:bg-black/5"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
            </ContactCard>
          </div>
          <div className="xl:flex-1 min-h-[320px] overflow-hidden rounded-2xl">
            <iframe
              title="Yudu Robotics location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.7277701730914!2d77.6595308!3d12.860851499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae6d68e15b4c7f%3A0x26b1f4d88e3e6927!2sYudu%20Robotics!5e0!3m2!1sen!2sin!4v1740458636266!5m2!1sen!2sin"
              className="block h-full min-h-[320px] w-full"
              style={{ border: 0 }}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Footer-Bottom */}
      <div className="flex flex-col space-y-12">
        <div className="flex justify-between">
          <div className="flex flex-col space-y-4">
            <div className="flex space-x-3 justify-start items-center">
              {renderSvg("logoYudoRobo")}
            </div>
            <p className="font-tthoves opacity-70 w-[70%] text-xl">
              Empowering innovation and creativity through cutting-edge
              robotics.
            </p>
          </div>

          {/* <div className="hidden sm:flex flex-col  space-y-4 ">
            <h1 className="text-lg font-tthoves opacity-70">
              Get the Plode app
            </h1>
            <a
              href="https://apps.apple.com/us/app/plode/id1580203387"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className=""
                src={renderImg("appStore")}
                alt="Download on the App Store"
              />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.bibox.bisoftsuite&hl=en_IN&pli=1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                className=""
                src={renderImg("googlePlay")}
                alt="Get it on Google Play"
              />
            </a>
          </div> */}
        </div>

        <BottomFooter />

        <div className="flex flex-col space-y-4 lg:space-x-32 justify-start lg:justify-start lg:flex-row lg:space-y-0 ">
          <p className="text-xs lg:text-lg font-tthoves opacity-70">
            © 2026 Yudu Robotics. A division of Evobi Automations Pvt.Ltd. All
            rights reserved.
          </p>
          <div className="flex space-x-6">
            {social_share.map((item, key) => (
              <div key={key}>
                <Link href={item.link} target="_blank" className="opacity-70">
                  {renderSvg(item.name)}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="h-[90vh]  w-full flex justify-center items-center">
        <Image
          width={1000}
          height={1000}
          src={renderImg("madeInIndia")}
          alt=""
          className=" w-auto h-36 object-contain"
        />
      </div>
    </div>
  );
};

export default Footer;
