import Logo from "@/components/logo"
import { Outlet } from "react-router-dom"
import { ToastContainer } from "react-toastify"

export default function AuthLayout(){
    return(
        <>
            <div className=" bg-gray-800 min-h-screen">
                <div className=" py-10 lg:py20 mx-auto w-[500px]">
                    <Logo />
                    <div className=" mt-10">
                        <Outlet />
                    </div>
                </div>
            </div>
            <ToastContainer
                pauseOnHover={false}
                pauseOnFocusLoss={false}
            />
        </>
    )
}