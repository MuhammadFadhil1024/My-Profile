"use client";

import React from 'react';
import Button from '@/components/ui/Button';

export default function Footer() {
    return (
        <footer className= "text-black bg-white py-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <hr/>
                <div className="flex flex-row justify-center items-center gap-4 pt-10">
                    <Button
                        isExternal={true}
                        variant="outline"
                        href="https://wa.me/6285748102065"
                        className=" text-black px-4 py-2 rounded-full hover:bg-gray-600 transition duration-300"
                    >
                        Whatsapp
                    </Button>
                    <Button
                        isExternal={true}
                        variant="outline"
                        href="https://github.com/MuhammadFadhil1024"
                        className=" text-black px-4 py-2 rounded-full hover:bg-gray-600 transition duration-300"
                    >
                        Github
                    </Button>
                </div>
            </div>
        </footer>
    );
}