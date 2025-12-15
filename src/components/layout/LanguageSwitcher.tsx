"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { ChangeEvent, useTransition } from "react";
import { Globe } from "lucide-react";

export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const nextLocale = e.target.value;
        startTransition(() => {
            router.replace(pathname, { locale: nextLocale });
        });
    };

    return (
        <div className="relative flex items-center border rounded-md px-2 py-1 hover:bg-accent transition-colors">
            <Globe className="w-4 h-4 mr-2 text-muted-foreground" />
            <select
                defaultValue={locale}
                onChange={handleChange}
                disabled={isPending}
                className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer appearance-none pr-4"
                style={{ textAlignLast: 'center' }}
            >
                <option value="es">ES</option>
                <option value="en">EN</option>
                <option value="fr">FR</option>
                <option value="de">DE</option>
                <option value="pt">PT</option>
            </select>
        </div>
    );
}
