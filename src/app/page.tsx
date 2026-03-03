"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import ContactText from '@/components/sections/contact/ContactText';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { Heart, Leaf, Users, Smartphone, Truck, Clock, Share2, MessageCircle, TrendingUp } from "lucide-react";

const navItems = [
  { name: "Discover", id: "features" },
  { name: "How It Works", id: "how-it-works" },
  { name: "Browse Meals", id: "products" },
  { name: "Join as Chef", id: "contact" }
];

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="largeSmall"
      background="noise"
      cardStyle="glass-elevated"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple brandName="HomeMeals" navItems={navItems} />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="HomeMeals"
          description="Taste authentic, home-cooked meals from talented home chefs. Order fresh, delicious food made with love and passion."
          background={{ variant: "noise" }}
          buttons={[
            { text: "Browse Meals", href: "#products" },
            { text: "Become a Chef", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          layoutOrder="default"
          imageSrc="http://img.b2bpic.net/free-photo/food-background-food-concept-with-various-tasty-fresh-ingredients-cooking-italian-food-ingredients-view-from-with-copy-space_1220-1363.jpg"
          imageAlt="Fresh homemade meals and cooking"
          frameStyle="card"
          mediaAnimation="opacity"
          ariaLabel="HomeMeals marketplace hero section"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTen
          title="Why Choose HomeMeals?"
          description="Experience the difference of authentic, home-prepared meals with the convenience of modern ordering."
          tag="Our Advantages"
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              id: "1",              title: "Authentic Home Cooking",              description: "Every meal is prepared in the homes of passionate cooks using their family recipes and quality ingredients. You're not just getting food, you're getting culinary stories.",              media: {
                imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-preparing-food-kitchen_23-2148804990.jpg?_wi=1"
              },
              items: [
                { icon: Heart, text: "Made with love and passion" },
                { icon: Leaf, text: "Fresh, quality ingredients" },
                { icon: Users, text: "Support local home chefs" }
              ],
              reverse: false
            },
            {
              id: "2",              title: "Easy Ordering & Delivery",              description: "Browse available meals in your area, place your order, and receive delicious food at your doorstep. Simple, fast, and reliable.",              media: {
                imageSrc: "http://img.b2bpic.net/free-vector/restaurant-ui-app-template_47987-1881.jpg?_wi=1"
              },
              items: [
                { icon: Smartphone, text: "Order in seconds through our app" },
                { icon: Truck, text: "Same-day delivery available" },
                { icon: Clock, text: "Real-time order tracking" }
              ],
              reverse: true
            },
            {
              id: "3",              title: "Build Community Connections",              description: "More than just a meal delivery service—HomeMeals is about connecting food lovers with passionate home chefs. Build relationships, discover new flavors, and support your community.",              media: {
                imageSrc: "http://img.b2bpic.net/free-vector/people-connecting-social-network-concept-template-lowpoly-style_1017-57689.jpg"
              },
              items: [
                { icon: Share2, text: "Rate and review your favorite chefs" },
                { icon: MessageCircle, text: "Direct messaging with chefs" },
                { icon: TrendingUp, text: "Follow favorite cooks and get updates" }
              ],
              reverse: false
            }
          ]}
        />
      </div>

      <div id="how-it-works" data-section="how-it-works">
        <MetricCardEleven
          title="How It Works"
          description="A simple four-step process to bring home-cooked meals to your table."
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={true}
          metrics={[
            {
              id: "1",              value: "Browse",              title: "Explore Meals",              description: "Search through available meals from chefs in your area",              imageSrc: "http://img.b2bpic.net/free-vector/restaurant-ui-app-template_47987-1881.jpg?_wi=2"
            },
            {
              id: "2",              value: "Order",              title: "Place Your Order",              description: "Choose your favorite meal and select delivery time",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-woman-preparing-food-kitchen_23-2148804990.jpg?_wi=2"
            },
            {
              id: "3",              value: "Enjoy",              title: "Receive Fresh Meals",              description: "Get your meal delivered fresh and ready to enjoy",              imageSrc: "http://img.b2bpic.net/free-photo/food-delivery-service-employee-talking-with-customer-phone-studio-background_482257-89035.jpg"
            }
          ]}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          title="Featured Home-Cooked Meals"
          description="Discover delicious meals prepared by talented home chefs in your community."
          tag="Popular Now"
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          products={[
            {
              id: "1",              name: "Authentic Margherita Pizza",              price: "$12.99",              variant: "Traditional Italian",              imageSrc: "http://img.b2bpic.net/free-photo/neapolitan-pizza-with-salami-arugula-tomatoes-sprinkled-with-cheese-wooden-board-tablecloth-cell-with-place-text_78826-2425.jpg",              imageAlt: "Homemade Margherita pizza"
            },
            {
              id: "2",              name: "Handmade Fresh Pasta",              price: "$10.49",              variant: "Homemade Pasta Primavera",              imageSrc: "http://img.b2bpic.net/free-photo/homemade-pasta-dark-background_1220-7204.jpg",              imageAlt: "Fresh homemade pasta"
            },
            {
              id: "3",              name: "Spiced Home Curry",              price: "$11.99",              variant: "Chicken Tikka Masala",              imageSrc: "http://img.b2bpic.net/free-photo/massaman-curry-frying-pan-with-spices-cement-floor_1150-20779.jpg",              imageAlt: "Homemade curry dish"
            },
            {
              id: "4",              name: "Homemade Dessert Box",              price: "$8.99",              variant: "Chocolate & Vanilla",              imageSrc: "http://img.b2bpic.net/free-photo/front-view-raw-pastry-flour-round-wooden-board-grater-hazelnuts-fresh-fruits-chocolates-gray-background_140725-159134.jpg",              imageAlt: "Homemade desserts"
            }
          ]}
          gridVariant="uniform-all-items-equal"
          carouselMode="buttons"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwelve
          testimonials={[
            {
              id: "1",              name: "Sarah Chen",              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg?_wi=1"
            },
            {
              id: "2",              name: "Marcus Williams",              imageSrc: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg?_wi=1"
            },
            {
              id: "3",              name: "Elena Rodriguez",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-businesswoman-smiling-camera_74855-3966.jpg"
            },
            {
              id: "4",              name: "James Thompson",              imageSrc: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg?_wi=2"
            },
            {
              id: "5",              name: "Priya Patel",              imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-portrait-office_1262-1506.jpg?_wi=2"
            },
            {
              id: "6",              name: "David Kim",              imageSrc: "http://img.b2bpic.net/free-photo/happy-businessman-smiling-camera_1163-4660.jpg?_wi=3"
            }
          ]}
          cardTitle="Over 5,000 satisfied diners and growing community of home chefs trust HomeMeals"
          cardTag="Community Loved"
          cardTagIcon={Heart}
          cardAnimation="slide-up"
          useInvertedBackground={true}
          ariaLabel="Customer testimonials section"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          title="Trusted by Food Lovers"
          description="HomeMeals has partnered with leading food platforms and community organizations."
          tag="Our Partners"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Local Community Centers",            "Food Safety Certified",            "Sustainability Partners",            "Delivery Network Alliance",            "Food Blogger Network",            "Culinary Association",            "Community Markets"
          ]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to share your culinary creations with your community? Join thousands of home chefs earning income by doing what they love."
          animationType="entrance-slide"
          buttons={[
            { text: "Start Cooking Today", href: "#" },
            { text: "Learn More", href: "#" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          ariaLabel="Call to action for home chefs"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Platform",              items: [
                { label: "Browse Meals", href: "#products" },
                { label: "How It Works", href: "#how-it-works" },
                { label: "Become a Chef", href: "#contact" },
                { label: "Pricing", href: "#" }
              ]
            },
            {
              title: "Community",              items: [
                { label: "About Us", href: "#" },
                { label: "Blog", href: "#" },
                { label: "Events", href: "#" },
                { label: "Contact", href: "#" }
              ]
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Food Safety", href: "#" },
                { label: "Careers", href: "#" }
              ]
            },
            {
              title: "Social",              items: [
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Twitter", href: "https://twitter.com" },
                { label: "TikTok", href: "https://tiktok.com" }
              ]
            }
          ]}
          bottomLeftText="© 2025 HomeMeals. All rights reserved."
          bottomRightText="Made with love for our community"
        />
      </div>
    </ThemeProvider>
  );
}
