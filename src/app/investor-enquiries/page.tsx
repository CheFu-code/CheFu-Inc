import Link from "next/link";
import localFont from "next/font/local";
import { pageMetadata } from "../site-metadata";
import styles from "./investor-enquiries.module.css";

const editorial = localFont({
    src: "./fonts/source-serif-4-400-latin.woff2",
    display: "swap",
    weight: "400",
    variable: "--investor-editorial",
});

export const metadata = pageMetadata({
    title: "Investor Enquiries | Chefu Technologies",
    description: "Contact Chefu Technologies about investment enquiries, funding, strategic partnerships and corporate developments.",
    path: "/investor-enquiries",
});

export default function Page() {
    return (
        <div className={`${styles.page} ${editorial.variable}`}>
            <header className={`${styles.container} ${styles.introduction}`}>
                <h1 className={styles.title}>
                    Investor{" "}<br />Enquiries
                </h1>
                <div className={styles.overview}>
                    <p>
                        Chefu Technologies develops software, practical AI systems and digital products in South Africa. This page is the company’s point of contact for prospective investors, venture capital firms, institutional investors and investment partners. Our long-term focus is to develop our product portfolio and strengthen our software and AI capabilities. Responsible innovation and continuous improvement guide our approach to sustainable growth and long-term value creation.
                    </p>
                    <Link href="/products" className={styles.textLink}>
                        View our products
                    </Link>
                </div>
            </header>

            <section className={styles.correspondence} aria-labelledby="investor-contact-heading">
                <div className={`${styles.container} ${styles.contactLayout}`}>
                    <h2 id="investor-contact-heading" className={styles.sectionTitle}>Investment enquiries</h2>
                    <div className={styles.contactDetails}>
                        <a href="mailto:investors@chefu.co.za" className={styles.email}>investors@chefu.co.za</a>
                        <p className={styles.guidance}>
                            For enquiries about potential investment opportunities, funding, strategic partnerships or corporate developments, please include your name, organisation (if applicable) and the purpose of your enquiry.
                        </p>
                        <a href="mailto:investors@chefu.co.za?subject=Funding%20enquiry" className={styles.primaryAction}>
                            Send an investor enquiry
                        </a>
                        <p className={styles.emailHelp}>
                            Your email app will open with “Funding enquiry” as the subject. Please review and send your message there.
                        </p>
                        <p className={styles.guidance}>
                            We welcome substantive discussions on how investment and partnership could support the company’s continued development.
                        </p>
                        <p className={styles.privacy}>
                            We use your contact details to respond to and manage your enquiry. Read our <Link href="/privacy">Privacy Policy</Link>.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
