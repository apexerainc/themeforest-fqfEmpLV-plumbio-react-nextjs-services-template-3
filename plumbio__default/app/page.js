import MainSlider from "./_components/index/MainSlider"
import OurServicesIndex from "./_components/index/OurServicesIndex"
import AboutIndex from "./_components/index/AboutIndex"
import TabsIndex from "./_components/index/TabsIndex"
import AdditionalServices from "./_components/index/AdditionalServices"
import HowWeWork from "./_components/index/HowWeWork"
import PromoFullWidth from "./_components/Common/PromoFullWidth"
import RequestQuote from "./_components/index/RequestQuote"
import Testimonials from "./_components/index/Testimonials"
import NewsLayout from "./_components/index/NewsLayout"
import Partners from "./_components/index/Partners"
export default function Home() {
	return (
		<main id="tt-pageContent" className="overflow-hidden">
			<MainSlider />
			<OurServicesIndex />
			<AboutIndex />
			<PromoFullWidth
				dataIcon="icon-154518"
				dataTitle={"Professional Water Damage \n Restoration in Slidell, LA!"}
				dataText="24/7 emergency water damage restoration services. Fast response, professional drying, and complete restoration."
				dataBgSrc="/images/bg-01.jpg"
				dataMaxWidth="745"
				dataAddClass="fullwidthPromo__inner_tab"
			/>
			<TabsIndex />
			<AdditionalServices />
			<HowWeWork />
			<PromoFullWidth
				dataIcon="icon-3410263"
				dataTitle={"Emergency Water Damage Service \n 24 Hours 7 Days a Week"}
				dataText="Fast water extraction and drying services from certified water damage restoration professionals in Slidell, LA"
				dataBgSrc="/images/bg-02.jpg"
				dataMaxWidth="745"
				dataAddClass="fullwidthPromo__inner_box section__indent-top"
			/>
			<RequestQuote />
			<Testimonials />
			<NewsLayout />
			<Partners />
		</main>
	)
}
