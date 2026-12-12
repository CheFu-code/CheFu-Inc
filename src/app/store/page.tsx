// import { getProducts } from "../../lib/products";
import { pageMetadata } from "../site-metadata";
// import { StoreCatalogClient } from "./StoreCatalogClient";

export const metadata = pageMetadata({
    title: "Chefu Store | Technology for the way you work",
    description:
        "Products from Chefu Technologies for focused work and everyday technology.",
    path: "/store",
});
// export const dynamic = "force-dynamic";

export default function StorePage() {
    // const products = await getProducts();

    return (
        <main className="min-h-screen bg-[#f5f5f4] px-4 pb-20 pt-20 text-slate-800 sm:px-6 sm:pt-24">
            <div className="mx-auto w-full max-w-6xl">
                <p className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-600">
                    The store catalogue is temporarily unavailable. Check back soon.
                </p>
                {/*
                {products.length === 0 ? (
                    <p className="rounded-2xl border border-slate-200 bg-white p-8 text-slate-600">
                        The store is being stocked. Check back soon.
                    </p>
                ) : (
                    <StoreCatalogClient initialProducts={products} />
                )}
                */}
            </div>
        </main>
    );
}
