import Link from "next/link";
import React from "react";

function Footer() {
  return (
    <>
      <div className="grid md:justify-items-center md:grid-cols-4 sm:grid-cols-2 lg:grid-cols-5 gap-2 py-8 px-5 md:px-10 bg-slate-50 border-t">
        <div className="flex-col">
          <p className="text-sm font-semibold text-black mb-2">
            My Dream Place
          </p>
          <p className="text-xs font-semibold text-gray-600">
            Your next goto companion for travel.
          </p>
        </div>

        <div className="flex-col cursor-pointer">
          <Link href="/">
            <p className="text-sm font-semibold text-black mb-2">Company</p>
          </Link>
          <div className="text-xs text-gray-600 ">
            <Link
              href="/about"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>About</p>
            </Link>
            <Link
              href="/jobs"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Jobs</p>
            </Link>
            <Link
              href="/newsroom"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Newsroom</p>
            </Link>
            <Link
              href="/advertising"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Advertising</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Contact</p>
            </Link>
          </div>
        </div>

        <div className="flex-col cursor-pointer">
          <p className="text-sm font-semibold text-black mb-2">Explore</p>
          <div className="text-xs text-gray-600">
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Australia</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>New Zealand</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>United State of America (USA)</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Greece</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Maldives</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Singapore</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p className="text-blue-500">See More</p>
            </Link>
          </div>
        </div>

        <div className="flex-col">
          <p className="text-sm font-semibold text-black mb-2">
            Terms and Policies
          </p>
          <div className="text-xs text-gray-600">
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Privacy policy</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Terms of use</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Accesibility</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Reward system Policy</p>
            </Link>
          </div>
        </div>
        <div className="flex-col">
          <p className="text-sm font-semibold text-black mb-2">Help</p>
          <div className="text-xs text-gray-600">
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Support</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Cancel your booking</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Use Coupon</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>Refund Policies</p>
            </Link>
            <Link
              href="/contact"
              className="cursor-pointer font-semibold hover:text-blue-500 hover:font-semibold"
            >
              <p>International Travel Document</p>
            </Link>
          </div>
        </div>
      </div>

      <div className="p-2 bg-slate-200">
        <p className="text-sm font-semibold text-gray-700 justify-self-end mr-2">
          &copy; My Dream Place {new Date().getFullYear()}
        </p>
      </div>
    </>
  );
}

export default Footer;
