import Link from 'next/link';
import React from 'react';
import { FaSellcast } from "react-icons/fa6";

const Logo = () => {
  return (
    <Link href={"/"} className="flex items-center gap-1">
            <FaSellcast size={28} className="text-primary" />
            <h2 className="text-xl font-bold"><span className='text-black'>E</span><span className="text-primary">-Sellz</span></h2>
    </Link>

  );
};

export default Logo;
