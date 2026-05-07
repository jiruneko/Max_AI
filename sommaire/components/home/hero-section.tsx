import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles } from "lucide-react"
// import { Arrow } from "radix-ui/internal"
import Link from "next/link"

export default function HeroSection() {
    return (
    <section className="relative mx-auto flex flex-col z-0 items-center justify-center py-16 sm:py-20 lg:pb-28 transition-all  lg:px-12 max-w-7xl">
        <div className="">
            <div className="relative p-[1px] overflow-hidden rounded-full bg-linear-to-r from-rose-200 via-rose-500 to-rose-800 animate-gradient-x group">
            <div className="relative px-6 py-2 text-base font-medium bg-white rounded-full group-hover:bg-gray-50 transition-colors duration-200">
            {/* <Sparkles className="h-6 w-6 mr-2 text-rose-800 animate-pulse" /> */}
            <Badge className="relative px-6 py-2 text-base font-medium bg-white rounded-full group-hover:bg-gray-50 transition-colors duration-200">
                <Sparkles className="h-6 w-6 mr-2 text-rose-600 animate-pulse" />
            <p className="text-base text-rose-600">Powerd by AI</p>
            </Badge>
            </div>
            </div>
            </div>
            <h1 className="font-bold py-6 text-center">
                <span className="relative inline-block">
                Transform PDFs into{' '} <span>concise </span><span className="absolute inset-0 bg-rose-200/50 -rotate-2 rounded-lg transform -skew-y-1"></span>summaries
                </span>
            </h1>
            <h2 className="text-lg sm:text-xl lg:text-2xl text-center px-4 lg:px-0 lg:max-w-4xl text-gray-600">Get a beautiful summary reel of the document in seconds.</h2>
            <div>
        <Button
            variant={"link"}
            asChild
            className="text-white rounded-full px-6 py-6 mt-6
            bg-gradient-to-r from-slate-900 via-rose-500 to-rose-500
            hover:from-rose-500 hover:to-slate-900
            hover:no-underline font-bold"
        >
            <Link href="/#pricing" className="flex items-center gap-2">
            <span>Try Sommarie</span>
            <ArrowRight className="animate-pulse" />
            </Link>
        </Button>
        </div>
            </section>
            );
        }