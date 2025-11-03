import EmailIcon from "@/assets/icons/email.svg";
import PhoneIcon from "@/assets/icons/phone.svg";
import DocumentIcon from "@/assets/icons/document.svg";
import AddressIcon from "@/assets/icons/address.svg";
import ShieldedLogo from "@/assets/images/site-blindado-logo-1.png";
import Image from "next/image";

export default function Footer() {
    return <div className="bg-black flex flex-col justify-center items-center h-fit py-6 p-2 text-white">
        <span className="ml-6">Naútica Pratas . Joalheria | Prata 925</span>
        <div className="w-[97.5%] h-[0.01rem] mt-2 bg-white self-center"/>
        
        <span className="ml-6 mt-2">Entre em contato conosco</span>
        <ul className="mt-4 ml-6 flex flex-col items-center">
            <div className="text-sm mb-6 flex flex-col">
                <li className="flex items-center mb-1">
                    <EmailIcon className="mr-1 w-5 h-5 text-blue-600" />
                    <span>test@email.com</span>
                </li>
                <li className="flex items-center mb-1">
                    <PhoneIcon className="mr-1 w-5 h-5 text-blue-600" />
                    <span>{"(88) 443333-3333"}</span>
                </li>
                <li className="flex items-center mb-1">
                    <PhoneIcon className="mr-1 w-5 h-5 text-blue-600" />
                    <span>{"(88) 447433-3333"}</span>
                </li>
                <li className="flex items-center mb-1">
                    <DocumentIcon className="mr-1 w-5 h-5 text-blue-600" />
                    <span>CNPJ: xxxxxxxxxxxx-xx</span>
                </li>
                <li className="flex items-center">
                    <AddressIcon className="mr-1 w-5 h-5 text-blue-600" />
                    <span>85128 Heitor Travessa - Itabira, AC / 85926-648</span>
                </li>
            </div>
        </ul>
        <div className="flex ml-4 my-1">
            <Image src={ShieldedLogo} className="w-60" alt="security-seal" />
        </div>
        {/* <div className="w-[98%] h-[0.01rem] mt-4 bg-white self-center"/> */}
    </div>
}
