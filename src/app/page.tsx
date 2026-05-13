"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { CheckCircle, MapPin, Mic } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="large"
        background="blurBottom"
        cardStyle="soft-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Habits",
          id: "habits",
        },
        {
          name: "Support",
          id: "faq",
        },
      ]}
      brandName="VoiceDiary"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="VoiceDiary"
      description="Your life, recorded. A secure voice-driven diary that transcribes, tracks your habits, and keeps you disciplined through smart analytics."
      buttons={[
        {
          text: "Get Started",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/artistic-blurry-colorful-wallpaper-background_58702-10024.jpg"
      imageAlt="voice recognition wave ui"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Voice Documentation",
          descriptions: [
            "Speak your thoughts, unlock with a keyphrase, and watch it transcribe in real-time.",
          ],
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DfbQYnssd7Dhr29w3OwxJRgs8l/uploaded-1778678068438-v9aivj1s.jpg",
        },
        {
          id: "f2",
          title: "Habit Report Card",
          descriptions: [
            "Monitor positive and negative habits with custom metrics designed to discipline and improve your life.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-colorful-overloaded-bullet-journal_23-2150168632.jpg",
        },
        {
          id: "f3",
          title: "Secure Cloud Sync",
          descriptions: [
            "Every note is timestamped and geotagged, stored securely in the cloud for easy retrieval.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-using-his-mobile-phone_53876-40348.jpg",
        },
      ]}
      title="welcome to the voice diary thingy! "
      description="yeah I made this crap just sent ya to see how bad could it be you review real so yeah review it and tell me menega "
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Discipline Through Data"
      description="We believe that tracking your daily inputs and habits is the key to meaningful life improvements."
      metrics={[
        {
          value: "100%",
          title: "Secure Encryption",
        },
        {
          value: "24/7",
          title: "Smart Availability",
        },
        {
          value: "100K+",
          title: "Daily Insights",
        },
      ]}
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/colorful-paper-chains-still-life_23-2149254062.jpg"
      imageAlt="data analytics metrics chart"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "85%",
          title: "Habit Goals",
          description: "Percentage of goals achieved",
          icon: CheckCircle,
        },
        {
          id: "m2",
          value: "12",
          description: "Entries recorded this week",
          title: "Daily Logs",
          icon: Mic,
        },
        {
          id: "m3",
          value: "150",
          description: "Locations recorded",
          title: "Places Visited",
          icon: MapPin,
        },
      ]}
      title="Your Growth Tracked"
      description="See your progress over time."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah Johnson",
          handle: "@sarah_j",
          testimonial: "VoiceDiary has completely changed how I track my morning routine.",
          imageSrc: "http://img.b2bpic.net/free-photo/good-mood-work_329181-14569.jpg",
        },
        {
          id: "2",
          name: "Michael Chen",
          handle: "@mchen",
          testimonial: "The habit report card feature is exactly what I needed for accountability.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-outdoor-businessman_23-2148763884.jpg",
        },
        {
          id: "3",
          name: "Emily Rodriguez",
          handle: "@emily_r",
          testimonial: "I love being able to record notes while I'm out and about.",
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-senior-female-posing-indoor_344912-1403.jpg",
        },
        {
          id: "4",
          name: "David Kim",
          handle: "@dkim",
          testimonial: "Finally, a way to log my thoughts without typing. It's incredibly fast.",
          imageSrc: "http://img.b2bpic.net/free-photo/pov-businessman-attending-videocall-meeting-office-using-online-videoconference-talk-consultant-about-financial-strategy-company-employee-chatting-remote-teleconference-close-up_482257-40929.jpg",
        },
        {
          id: "5",
          name: "Alex Smith",
          handle: "@alexs",
          testimonial: "Tracking my commute moods has been very eye-opening for me.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-exhausted-workaholic-man-manager-typing-financial-strategy-using-laptop-computer-while-sitting-desk-table-business-company-office_482257-2321.jpg",
        },
      ]}
      title="Transforming Habits"
      description="What our users say about VoiceDiary."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Is my data secure?",
          content: "Yes, all data is encrypted and synced securely via our cloud infrastructure.",
        },
        {
          id: "q2",
          title: "Does it work offline?",
          content: "The app records audio locally first and uploads as soon as you have internet access.",
        },
        {
          id: "q3",
          title: "Can I customize my habits?",
          content: "Absolutely. You can define any habits you want to focus on in the habit dashboard.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Answers to common queries about our diary app."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="OOui ready to start?"
      description="Join the waitlist or contact our support team today."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-writing-from-phone-mock-up_23-2148218604.jpg"
      imageAlt="mobile phone diary app desk"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Help",
              href: "#faq",
            },
          ],
        },
      ]}
      logoText="VoiceDiary"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
