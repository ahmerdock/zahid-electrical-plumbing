import type { Localized } from "@/interfaces";
import type { IServicesCopy } from "./services.interface";
import type { StaticImageData } from "next/image";
import {
  ApplianceImg,
  DbRepairImg,
  DistributionBoardImg,
  FaultTestingImg,
  LeakRepairImg,
  LightingImg,
  PipeWorkImg,
  PowerLossImg,
  SocketImg,
  TapFittingImg,
  WallWiringImg,
  WaterHeaterImg,
} from "@/assets/images";

export const SERVICES_COPY: Localized<IServicesCopy> = {
  en: {
    title: "Electrical and plumbing services",
    lead: "From a loose socket or a dripping tap to the wiring of a whole house. If your job is not listed, send a photo and ask.",
    unlisted: "Job not listed?",
    ask: "Ask about this",
    askMessage: "Hello Zahid Electrical & Plumbing, I want to ask about:",
    groups: [
      {
        title: "Electrical",
        items: [
          {
            name: "Short circuit repair",
            detail:
              "Finding the damaged cable, socket or fitting and making it safe.",
          },
          {
            name: "DB repair",
            detail:
              "Breakers, loose terminals and burnt connections in the distribution board.",
          },
          {
            name: "Tripping breakers",
            detail: "Tracing overloads, leakage and faulty appliances.",
          },
          {
            name: "Power loss",
            detail: "A room or floor that has gone dead while the rest works.",
          },
          {
            name: "House wiring",
            detail: "New builds, renovation and rewiring of old circuits.",
          },
          {
            name: "Sockets and switches",
            detail: "New points, replacements and relocation.",
          },
          {
            name: "Lighting",
            detail: "Ceiling lights, spotlights, outdoor lights and fans.",
          },
          {
            name: "Appliance circuits",
            detail:
              "Separate supply for air conditioners, water heaters and cookers.",
          },
        ],
      },
      {
        title: "Plumbing",
        items: [
          {
            name: "Leak repair",
            detail:
              "Pipes and joints under sinks, in bathrooms and in kitchens.",
          },
          {
            name: "Taps and bathroom fittings",
            detail: "Fitting and replacing taps, basins, toilets and sprayers.",
          },
          {
            name: "Water heaters",
            detail:
              "Installation, replacement and heaters that have stopped working.",
          },
          {
            name: "Pipe work",
            detail: "New water and drain lines for renovation and new builds.",
          },
        ],
      },
    ],
  },
  ar: {
    title: "خدمات الكهرباء والسباكة",
    lead: "من فيش مرتخٍ أو خلاط يقطر إلى تمديدات منزل كامل. إذا لم تجد طلبك، أرسل صورة واسأل.",
    unlisted: "طلبك غير موجود؟",
    ask: "اسأل عن هذه الخدمة",
    askMessage: "السلام عليكم، أريد الاستفسار عن:",
    groups: [
      {
        title: "الكهرباء",
        items: [
          {
            name: "إصلاح التماس الكهربائي",
            detail: "تحديد السلك أو الفيش أو القطعة المتضررة وتأمينها.",
          },
          {
            name: "إصلاح لوحة التوزيع",
            detail:
              "القواطع والأطراف المرتخية والتوصيلات المحترقة داخل الطبلون.",
          },
          {
            name: "فصل القواطع",
            detail: "تتبع الحمل الزائد والتسريب والأجهزة المعطلة.",
          },
          {
            name: "انقطاع الكهرباء",
            detail: "غرفة أو دور بلا كهرباء والباقي يعمل.",
          },
          {
            name: "تمديدات المنازل",
            detail: "المباني الجديدة والترميم وإعادة تمديد الدوائر القديمة.",
          },
          {
            name: "الأفياش والمفاتيح",
            detail: "نقاط جديدة واستبدال ونقل.",
          },
          {
            name: "الإنارة",
            detail: "إنارة السقف والسبوت لايت والإنارة الخارجية والمراوح.",
          },
          {
            name: "دوائر الأجهزة",
            detail: "تغذية مستقلة للمكيفات والسخانات والأفران.",
          },
        ],
      },
      {
        title: "السباكة",
        items: [
          {
            name: "كشف وإصلاح التسربات",
            detail: "المواسير والوصلات تحت المغاسل وفي الحمامات والمطابخ.",
          },
          {
            name: "الخلاطات وأدوات الحمام",
            detail: "تركيب واستبدال الخلاطات والمغاسل والمراحيض والشطافات.",
          },
          {
            name: "سخانات الماء",
            detail: "التركيب والاستبدال وإصلاح السخان المتعطل.",
          },
          {
            name: "تمديدات المواسير",
            detail: "خطوط ماء وصرف جديدة للترميم والمباني الجديدة.",
          },
        ],
      },
    ],
  },
};

// Photos in the same order as `groups` and their items above.
export const SERVICE_PHOTOS: StaticImageData[][] = [
  [
    FaultTestingImg,
    DbRepairImg,
    DistributionBoardImg,
    PowerLossImg,
    WallWiringImg,
    SocketImg,
    LightingImg,
    ApplianceImg,
  ],
  [LeakRepairImg, TapFittingImg, WaterHeaterImg, PipeWorkImg],
];
