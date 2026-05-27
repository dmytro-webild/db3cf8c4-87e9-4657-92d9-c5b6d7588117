"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Coffee, Leaf, Sandwich } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="large"
        background="floatingGradient"
        cardStyle="layered-gradient"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Shop",
          id: "#shop",
        },
        {
          name: "Events",
          id: "#events",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      button={{
        text: "Make a Reservation",
        href: "#contact",
      }}
      logoSrc="http://img.b2bpic.net/free-vector/aesthetic-badge-template-vector-cafe-set-remixed-from-public-domain-artworks_53876-111832.jpg"
      brandName="Mary Mac's Tea Room"
    />
  </div>

  <div id="home" data-section="home">
      <HeroSplitDoubleCarousel
      background={{
        variant: "plain",
      }}
      title="Experience the Timeless Charm of Mary Mac's Tea Room"
      description="Step into a world of elegance and indulge in our exquisite teas, delectable pastries, and savory delights. Perfect for a memorable afternoon."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/breakfast-composition_23-2148104748.jpg?_wi=1",
          imageAlt: "Elegant tea room interior with classic decor",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/top-close-up-view-cake-cake-with-berries-citrus-fruits-cupcake-lace-doily-cup-tea_140725-123285.jpg?_wi=1",
          imageAlt: "Assorted delicate pastries and finger sandwiches",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/lemony-tea-with-cookies-dried-herbs-cinnamon-sticks-grungy-blue-cutting-board-flat-lay_176474-6685.jpg",
          imageAlt: "Steaming hot tea in a porcelain cup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/traditional-chinese-teapot-with-stacked-teacups-wooden-table_23-2148186321.jpg",
          imageAlt: "Ornate vintage teapots and fine china",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/two-female-friends-drinking-cup-coffee-kitchen_23-2147894481.jpg",
          imageAlt: "Friends enjoying afternoon tea and conversation",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/half-top-view-delicious-fruity-cake-with-yellow-syrup-french-macarons-cup-tea-white-desk_140725-61733.jpg",
          imageAlt: "Display of freshly baked goods and cakes",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dessert-flowers-table-high-angle_23-2149434117.jpg",
          imageAlt: "Outdoor garden tea party setting",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tea-cup-flower-bouquet_23-2148322147.jpg",
          imageAlt: "Vintage ornate clock in a tea room",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/dessert-tea-table_1304-4060.jpg",
          imageAlt: "Elegant tea room interior with classic decor",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fresh-bruschetta-appetizers-wooden-table_181624-28473.jpg",
          imageAlt: "Assorted delicate pastries and finger sandwiches",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-view-cup-coffee-with-milk_23-2148337163.jpg",
          imageAlt: "Steaming hot tea in a porcelain cup",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/nice-tea-set-dark_23-2147747279.jpg",
          imageAlt: "Ornate vintage teapots and fine china",
        },
      ]}
      buttons={[
        {
          text: "View Our Menu",
          href: "#menu",
        },
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/women-eating-drinking-cafe_23-2147785406.jpg",
          alt: "Group of women enjoying tea",
        },
        {
          src: "http://img.b2bpic.net/free-photo/romantic-date_1098-14854.jpg",
          alt: "Couple on a romantic date",
        },
        {
          src: "http://img.b2bpic.net/free-photo/crop-woman-taking-picture-friend_23-2147785285.jpg",
          alt: "Woman taking a picture",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-drinking-coffee-morning-restaurant_1157-36673.jpg",
          alt: "Woman drinking coffee",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-taking-selfie-him-woman_23-2148372329.jpg",
          alt: "Man taking a selfie with woman",
        },
      ]}
      avatarText="Loved by over 5000 guests"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/luxury-logotype-template_23-2147859912.jpg",
          alt: "Luxury Tea Logo 1",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/cafe-vintage-badge-template-set-remixed-from-public-domain-artworks_53876-119475.jpg",
          alt: "Cafe Vintage Badge 1",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/ornamental-vintage-logo-with-frame-set_52683-369.jpg",
          alt: "Ornamental Vintage Logo",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-psd/aesthetic-badge-template-psd-cafe-set-remixed-from-public-domain-artworks_53876-141768.jpg",
          alt: "Aesthetic Cafe Badge",
        },
        {
          type: "text",
          text: "Featured in Local Guides",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Our Story: A Legacy of Tea and Hospitality"
      description={[
        "Mary Mac's Tea Room began as a cherished dream to create a serene escape where guests could savor the simple pleasures of life. Founded by Mary Mac herself, our tea room has grown from a cozy corner into a beloved community hub, known for its warm ambiance and impeccable service.",
        "We carefully source the finest loose-leaf teas from around the globe and craft a menu of delicious pastries and light bites, all made with love and attention to detail. Every visit to Mary Mac's is an invitation to slow down, connect, and create beautiful memories over a cup of tea.",
      ]}
      buttons={[
        {
          text: "Meet Mary Mac",
          href: "#about-detail",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Classic Afternoon Tea",
          description: "Indulge in a three-tiered stand featuring finger sandwiches, freshly baked scones with clotted cream and preserves, and an array of miniature desserts, accompanied by your choice of loose-leaf tea.",
          icon: Coffee,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/ceramic-cup-foamy-hot-coffee-placed-blue-cloth_114579-83650.jpg",
              imageAlt: "Classic Earl Grey tea",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/high-angle-raspberry-jam-bread-with-jar_23-2148585322.jpg",
              imageAlt: "Freshly baked scone with clotted cream",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/aesthetic-badge-template-vector-cafe-set-remixed-from-public-domain-artworks_53876-111832.jpg",
          imageAlt: "steaming cup of Earl Grey tea",
        },
        {
          title: "Seasonal Specialties",
          description: "Explore our rotating menu of seasonal teas and pastries, crafted with the freshest ingredients to capture the essence of each season.",
          icon: Leaf,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/white-ceramic-teacup-brown-surface_417767-163.jpg",
              imageAlt: "Vibrant green matcha latte",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-delicious-dessert-table_23-2148529427.jpg",
              imageAlt: "Slice of vegan chocolate cake",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/breakfast-composition_23-2148104748.jpg?_wi=2",
          imageAlt: "steaming cup of Earl Grey tea",
        },
        {
          title: "Savory Bites & Light Lunches",
          description: "Beyond sweets, we offer a selection of artisanal sandwiches, quiches, and salads, perfect for a light lunch or savory addition to your tea experience.",
          icon: Sandwich,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/fresh-lime-strawberry-mint-infused-water-cocktail-detox-drink-lemonade-summer-drinks-health-care-concept_114579-4772.jpg",
              imageAlt: "Refreshing iced herbal tea",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-close-view-pastry-with-greens-baked-along-with-notepad-blue-background_140725-49835.jpg",
              imageAlt: "Savory quiche slice",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/top-close-up-view-cake-cake-with-berries-citrus-fruits-cupcake-lace-doily-cup-tea_140725-123285.jpg?_wi=2",
          imageAlt: "steaming cup of Earl Grey tea",
        },
      ]}
      title="A Taste of Tradition: Our Signature Offerings"
      description="Discover a selection of our most loved teas, delectable pastries, and savory treats, all prepared to perfection."
    />
  </div>

  <div id="shop" data-section="shop">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "tea-1",
          brand: "Mary Mac's Exclusives",
          name: "Signature Black Tea Blend",
          price: "$18.00",
          rating: 5,
          reviewCount: "24 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-cup-tea-with-presents-flowers-light-background-breakfast-ceremony-flavor-fruit-food-color-morning-flower_140725-159261.jpg",
          imageAlt: "Mary Mac's Signature Black Tea Blend",
        },
        {
          id: "accessory-1",
          brand: "Elegant Living",
          name: "Artisan Tea Infuser",
          price: "$12.50",
          rating: 4,
          reviewCount: "18 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-black-teapot-with-dried-tea-herb_23-2148208389.jpg",
          imageAlt: "Artisan Tea Infuser",
        },
        {
          id: "teaware-1",
          brand: "Heirloom Collections",
          name: "Floral Porcelain Teacup Set",
          price: "$35.00",
          rating: 5,
          reviewCount: "15 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/essential-kitchen-items-moody-backdrop_58702-17809.jpg",
          imageAlt: "Floral Porcelain Teacup Set",
        },
        {
          id: "sweets-1",
          brand: "Mary Mac's Bakery",
          name: "Traditional Shortbread Cookies",
          price: "$10.00",
          rating: 5,
          reviewCount: "30 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-pepernoten-milk_23-2149766864.jpg",
          imageAlt: "Traditional Shortbread Cookies",
        },
        {
          id: "tea-2",
          brand: "Pure Harmony",
          name: "Soothing Herbal Infusion",
          price: "$16.00",
          rating: 4,
          reviewCount: "10 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/back-school-concept-with-woman-studying-library_23-2148172392.jpg",
          imageAlt: "Soothing Herbal Infusion",
        },
        {
          id: "gift-1",
          brand: "Mary Mac's Gifts",
          name: "Deluxe Afternoon Tea Basket",
          price: "$75.00",
          rating: 5,
          reviewCount: "8 reviews",
          imageSrc: "http://img.b2bpic.net/free-photo/composition-breakfast-objects-fathers-day_23-2148098308.jpg",
          imageAlt: "Deluxe Afternoon Tea Basket",
        },
      ]}
      title="Bring the Mary Mac's Experience Home"
      description="Shop our selection of premium loose-leaf teas, elegant teaware, and delightful baked goods, perfect for gifts or personal indulgence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Eleanor Vance",
          role: "Regular Guest",
          testimonial: "Mary Mac's Tea Room is my little slice of heaven. The atmosphere is so charming, and the Earl Grey tea is simply the best I've ever had. A true gem!",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-having-coffee-restaurant_23-2148172654.jpg",
          imageAlt: "Eleanor Vance, a regular guest",
        },
        {
          id: "2",
          name: "Liam & Chloe P.",
          role: "First-Time Visitors",
          testimonial: "We stumbled upon Mary Mac's and were absolutely captivated! The pastries are exquisite, and the service makes you feel right at home. We'll be back!",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-aged-couple-having-fun-christmas_1187-689.jpg",
          imageAlt: "Liam and Chloe P., first-time visitors",
        },
        {
          id: "3",
          name: "Mrs. Genevieve Sterling",
          role: "Local Enthusiast",
          testimonial: "For years, Mary Mac's has been the go-to spot for my ladies' luncheons. The consistency in quality and delightful new seasonal treats never disappoints.",
          imageSrc: "http://img.b2bpic.net/free-photo/hand-holding-perforated-paper-star-shape-with-ocean-background_53876-46921.jpg",
          imageAlt: "Mrs. Genevieve Sterling, a local enthusiast",
        },
        {
          id: "4",
          name: "Chef David Evans",
          role: "Pastry Consultant",
          testimonial: "As a professional chef, I'm deeply impressed by the dedication to craft and fresh ingredients here. The scones are perfection, and the cakes are divine.",
          imageSrc: "http://img.b2bpic.net/free-photo/old-lady-wearing-chef-apron-bonete-home-kitchen-with-flour-table-baking-looking-camera-smile-retired-elderly-baker-preparing-bakery-ingredients-cook-homemade-bread-cakes_482257-14387.jpg",
          imageAlt: "Chef David Evans, a pastry consultant",
        },
        {
          id: "5",
          name: "The Miller Family",
          role: "Family Outing",
          testimonial: "A wonderful experience for the whole family! Even our little ones enjoyed the hot chocolate and small treats. A lovely tradition we look forward to continuing.",
          imageSrc: "http://img.b2bpic.net/free-photo/senior-woman-holding-her-daughter-grand-daughter-s-hand-breakfast_23-2148202838.jpg",
          imageAlt: "The Miller Family enjoying an outing",
        },
      ]}
      title="What Our Guests Are Saying"
      description="Hear from those who have experienced the warmth and delight of Mary Mac's Tea Room."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Local Eats Magazine",
        "The Daily Brew Chronicle",
        "Gourmet Tea Aficionados",
        "Community Corner News",
        "Sweet Treats Weekly",
        "Taste of the Town Blog",
        "Vintage Charm Review",
      ]}
      title="As Seen In & Valued By"
      description="Proudly featured in local publications and adored by our cherished community and partners."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "Do I need a reservation for afternoon tea?",
          content: "Reservations are highly recommended, especially on weekends and holidays, to ensure we can accommodate you and provide the best experience. Walk-ins are welcome for general tea and pastry service, subject to availability.",
        },
        {
          id: "faq-2",
          title: "Do you offer options for dietary restrictions?",
          content: "Yes, we strive to accommodate various dietary needs. Please inform us of any allergies or restrictions when booking your reservation, and we will do our best to provide suitable alternatives.",
        },
        {
          id: "faq-3",
          title: "What are your opening hours?",
          content: "We are open Tuesday to Saturday from 10:00 AM to 5:00 PM, and Sunday from 11:00 AM to 4:00 PM. We are closed on Mondays.",
        },
        {
          id: "faq-4",
          title: "Can I host a private event at Mary Mac's?",
          content: "Absolutely! Our charming tea room is perfect for private events, including bridal showers, baby showers, birthdays, and corporate gatherings. Please contact us directly to discuss your event needs and availability.",
        },
        {
          id: "faq-5",
          title: "Do you offer gift certificates?",
          content: "Yes, gift certificates are available for purchase both in-store and online. They make a perfect gift for any tea lover!",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/decorative-slate-green-leaf_23-2147608877.jpg"
      imageAlt="Open menu book and a tea cup"
      mediaAnimation="opacity"
      title="Frequently Asked Questions"
      description="Find quick answers to common questions about reservations, dietary needs, and our services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Plan Your Visit or Event"
      description="We'd love to hear from you! For reservations, private event inquiries, or any other questions, please reach out."
      inputPlaceholder="Enter your email for updates"
      buttonText="Subscribe"
      termsText="By subscribing, you agree to receive email updates from Mary Mac's Tea Room."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Shop",
              href: "#shop",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Reservations",
              href: "#contact",
            },
            {
              label: "Private Events",
              href: "#contact",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Cookie Policy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Mary Mac's Tea Room"
      copyrightText="© 2024 Mary Mac's Tea Room. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
