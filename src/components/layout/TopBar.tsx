import { Clock3, Mail, Phone } from "lucide-react";
import {FaFacebook, FaInstagram, FaTiktok} from "react-icons/fa";
import { CONTACT_DETAILS } from "@/data/salonData";

export default function TopBar() {
  return (
    <div className="bg-[#be408e] text-white">
      <div className="mx-auto flex max-w-295 items-center justify-between px-5 py-2 text-sm sm:text-[13px]">
        <div className="flex items-center gap-5">
          <a href={`tel:+${CONTACT_DETAILS.whatsappNumber}`} className="flex items-center gap-2">
            <Phone size={14} />
            {CONTACT_DETAILS.phoneDisplay}
          </a>
          <a href={`mailto:${CONTACT_DETAILS.email}`} className="hidden items-center gap-2 sm:flex">
            <Mail size={14} />
            {CONTACT_DETAILS.email}
          </a>
        </div>
        <div className="flex items-center gap-5">
          <p className="hidden items-center gap-2 sm:flex">
            <Clock3 size={14} className="" />
            {CONTACT_DETAILS.hours}
          </p>
          <div className="flex items-center gap-3">
            <a href={CONTACT_DETAILS.facebookUrl} target="_blank" rel="noopener noreferrer">
              <FaFacebook className="h-4 w-4" />
            </a>
            <a href={CONTACT_DETAILS.instagramUrl} target="_blank" rel="noopener noreferrer">
              <FaInstagram className="h-4 w-4" />
            </a>
            <a href={CONTACT_DETAILS.tiktokUrl} target="_blank" rel="noopener noreferrer">
              <FaTiktok className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
