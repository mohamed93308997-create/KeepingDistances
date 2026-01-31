import { Button } from "@/components/ui/button";
import { Lock, Shield, Users, MessageSquare, Eye, Settings, Mail, Download, ArrowRight, CheckCircle, Phone, ChevronDown, Star, Zap, Globe, TrendingUp } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Modern Minimalism with Security Focus
 * - Clean, professional layout with dark blue (#1e3a8a) and light blue (#3b82f6)
 * - Focus on security and privacy with protective visual elements
 * - Smooth animations and transitions for professional feel
 */

export default function Home() {
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);
  const [expandedSecurity, setExpandedSecurity] = useState<number | null>(null);

  const features = [
    {
      id: 1,
      title: "التشفير الكامل",
      icon: Lock,
      color: "bg-blue-700",
      shortDesc: "تشفير من النهاية إلى النهاية",
      fullDesc: "تشفير من النهاية إلى النهاية (E2E) لجميع المحادثات. لا أحد يمكنه قراءة رسائلك سوى المستقبل. نستخدم تقنية AES-256 الأعلى في العالم لضمان حماية بياناتك."
    },
    {
      id: 2,
      title: "الخصوصية الكاملة",
      icon: Eye,
      color: "bg-green-600",
      shortDesc: "رقم هاتفك محمي تماماً",
      fullDesc: "رقم هاتفك محمي. لن يظهر لأي شخص إلا إذا اخترت مراسلته مباشرة. حتى المشرفين لا يمكنهم رؤية أرقام الهاتف. تحكم كامل في من يرى معلوماتك الشخصية."
    },
    {
      id: 3,
      title: "محتوى متنوع",
      icon: MessageSquare,
      color: "bg-cyan-600",
      shortDesc: "أرسل أي شيء بأمان",
      fullDesc: "أرسل نصوص وصور وفيديوهات وملفات صوتية بجودة عالية بأمان تام. دعم كامل للملفات بأنواعها. كل المحتوى مشفر ومحمي من الوصول غير المصرح."
    },
    {
      id: 4,
      title: "إدارة جهات الاتصال",
      icon: Users,
      color: "bg-blue-700",
      shortDesc: "تنظيم ذكي للاتصالات",
      fullDesc: "أضف وابحث عن جهات الاتصال بسهولة. منع تكرار الأسماء لتنظيم أفضل. البحث الذكي يدعم البحث بالاسم أو رقم الهاتف. تصنيفات مخصصة لتنظيم أفضل."
    },
    {
      id: 5,
      title: "نظام المشرفين",
      icon: Shield,
      color: "bg-purple-600",
      shortDesc: "تحكم كامل على الحسابات",
      fullDesc: "تحكم كامل على الحسابات والمحادثات مع إمكانية تعيين صلاحيات مخصصة. إضافة مشرفين متعددين. مراقبة شاملة للنشاطات. تقارير مفصلة عن الاستخدام."
    },
    {
      id: 6,
      title: "إدارة متقدمة",
      icon: Settings,
      color: "bg-orange-600",
      shortDesc: "حذف وتحكم شامل",
      fullDesc: "حذف الرسائل والمحادثات بالكامل مع تحكم كامل في الإعدادات. خيارات متقدمة للحذف الآمن. استعادة البيانات المحذوفة في فترة زمنية محددة. نسخ احتياطية آمنة."
    }
  ];

  const securityFeatures = [
    {
      id: 1,
      title: "التشفير AES-256",
      desc: "أعلى مستويات التشفير العسكري"
    },
    {
      id: 2,
      title: "التحقق الثنائي (2FA)",
      desc: "حماية إضافية برقم الهاتف أو البريد"
    },
    {
      id: 3,
      title: "إخفاء النشاط",
      desc: "تحكم في من يرى آخر ظهور لك"
    },
    {
      id: 4,
      title: "عدم تتبع البيانات",
      desc: "لا نجمع أو نبيع بيانات المستخدمين"
    }
  ];

  const stats = [
    { label: "مستخدم نشط", value: "100K+", icon: Users },
    { label: "دول مدعومة", value: "50+", icon: Globe },
    { label: "رسائل آمنة يومياً", value: "10M+", icon: TrendingUp },
    { label: "وقت التشفير", value: "<1ms", icon: Zap }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-700 to-blue-500 rounded-lg flex items-center justify-center">
              <Lock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900">Keeping Distances</h1>
              <p className="text-xs text-gray-500">تطبيق الدردشة الآمن</p>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="#features" className="text-gray-700 hover:text-blue-700 transition">الميزات</a>
            <a href="#privacy" className="text-gray-700 hover:text-blue-700 transition">الخصوصية</a>
            <a href="#support" className="text-gray-700 hover:text-blue-700 transition">الدعم</a>
            <Button className="bg-blue-700 hover:bg-blue-800">تحميل التطبيق</Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-4">
                <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                  🔒 التطبيق الأول في الأمان
                </div>
                <h2 className="text-5xl lg:text-6xl font-bold text-blue-900 leading-tight">
                  تطبيق الدردشة الآمن
                </h2>
                <p className="text-xl text-gray-600">
                  اتصل بأمان وخصوصية تامة. حماية بيانات متقدمة مع تشفير من النهاية إلى النهاية. الخيار الأول لملايين المستخدمين حول العالم.
                </p>
              </div>
              <div className="flex gap-4 pt-4 flex-wrap">
                <Button size="lg" className="bg-blue-700 hover:bg-blue-800 text-white gap-2">
                  <Download className="w-5 h-5" />
                  تحميل الآن
                </Button>
                <Button size="lg" variant="outline" className="border-blue-700 text-blue-700 hover:bg-blue-50">
                  اعرف المزيد
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
              
              {/* Contact Info */}
              <div className="pt-8 border-t border-gray-200 space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-700" />
                  <span className="text-gray-700 font-semibold">01070028368</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-700" />
                  <a href="mailto:mohamed93308997@gmail.com" className="text-blue-700 hover:text-blue-900 font-semibold">
                    البريد الفني
                  </a>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative h-96 lg:h-full">
              <img 
                src="/images/hero-background.png" 
                alt="Security and Privacy" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <Icon className="w-8 h-8 mx-auto mb-3 opacity-80" />
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-blue-100 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">الميزات الرئيسية</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اكتشف كيف يوفر Keeping Distances أفضل تجربة دردشة آمنة مع ميزات متقدمة لا تجدها في أي تطبيق آخر
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              const isExpanded = expandedFeature === feature.id;
              
              return (
                <div 
                  key={feature.id}
                  className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => setExpandedFeature(isExpanded ? null : feature.id)}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`${feature.color} w-14 h-14 rounded-lg flex items-center justify-center`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 mb-3">{feature.title}</h3>
                  
                  {isExpanded ? (
                    <p className="text-gray-600 text-sm leading-relaxed animate-fade-in">
                      {feature.fullDesc}
                    </p>
                  ) : (
                    <p className="text-gray-600 text-sm">
                      {feature.shortDesc}
                    </p>
                  )}
                  
                  {!isExpanded && (
                    <div className="mt-3 text-blue-700 text-sm font-semibold flex items-center gap-1">
                      اعرض المزيد
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Privacy & Security Section */}
      <section id="privacy" className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-96 lg:h-full order-2 lg:order-1">
              <img 
                src="/images/privacy-illustration.png" 
                alt="Privacy Protection" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>

            {/* Content */}
            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <h2 className="text-4xl font-bold text-blue-900 mb-4">الخصوصية والأمان</h2>
                <p className="text-lg text-gray-600">
                  نحن نضع خصوصيتك في المقام الأول. كل جانب من التطبيق مصمم لحماية بياناتك بأعلى معايير الأمان العالمية.
                </p>
              </div>

              <div className="space-y-4">
                {securityFeatures.map((item, index) => (
                  <div 
                    key={item.id}
                    className="flex gap-4 cursor-pointer p-4 rounded-lg hover:bg-blue-50 transition"
                    onClick={() => setExpandedSecurity(expandedSecurity === index ? null : index)}
                  >
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-bold text-blue-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Button className="bg-blue-700 hover:bg-blue-800 text-white w-full gap-2">
                <Shield className="w-5 h-5" />
                اقرأ سياسة الخصوصية الكاملة
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Messaging Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-blue-900 mb-4">تجربة دردشة متقدمة</h2>
                <p className="text-lg text-gray-600">
                  أرسل أي شيء بأمان - من الرسائل البسيطة إلى الملفات المعقدة. تجربة سلسة وسريعة مع أعلى مستويات الحماية.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">رسائل نصية منسقة</h3>
                    <p className="text-gray-600">دعم للخط العريض والمائل والتنسيقات الأخرى مع معاينة فورية</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-green-700" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">صور وفيديوهات</h3>
                    <p className="text-gray-600">أرسل محتوى بجودة عالية مع تعليقات وتأثيرات</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-700" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">ملفات وفويس نوت</h3>
                    <p className="text-gray-600">شارك ملفات PDF والرسائل الصوتية بسهولة وأمان</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-6 h-6 text-cyan-700" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">مجموعات آمنة</h3>
                    <p className="text-gray-600">أنشئ مجموعات دردشة محمية بنفس مستوى الأمان</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative h-96 lg:h-full">
              <img 
                src="/images/messaging-feature.png" 
                alt="Messaging Features" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Management Section */}
      <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-96 lg:h-full order-2 lg:order-1">
              <img 
                src="/images/contacts-management.png" 
                alt="Contact Management" 
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
              />
            </div>

            {/* Content */}
            <div className="space-y-8 order-1 lg:order-2">
              <div>
                <h2 className="text-4xl font-bold text-blue-900 mb-4">إدارة جهات الاتصال</h2>
                <p className="text-lg text-gray-600">
                  نظام ذكي لإدارة جهات الاتصال مع حماية كاملة للخصوصية وتنظيم احترافي.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">البحث الذكي</h3>
                    <p className="text-gray-600">ابحث عن أي شخص باستخدام الاسم أو رقم الهاتف بسرعة فائقة</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">منع التكرار</h3>
                    <p className="text-gray-600">أسماء فريدة لتنظيم أفضل وتجنب الالتباس والخطأ</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">إضافة سهلة</h3>
                    <p className="text-gray-600">أضف جهات اتصال بسهولة عند التسجيل الأول أو في أي وقت</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold text-blue-900 mb-1">حالة شخصية</h3>
                    <p className="text-gray-600">عدّل حالتك (متاح، مشغول، في اجتماع) بحرية وخصوصية</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-16">لماذا تختار Keeping Distances؟</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition">
              <Star className="w-8 h-8 mb-4 text-yellow-300" />
              <h3 className="text-xl font-bold mb-3">أفضل الأمان</h3>
              <p className="text-blue-100">تشفير عسكري من الدرجة الأولى يحمي كل رسالة</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition">
              <Zap className="w-8 h-8 mb-4 text-yellow-300" />
              <h3 className="text-xl font-bold mb-3">سرعة فائقة</h3>
              <p className="text-blue-100">تطبيق خفيف وسريع يعمل على جميع الأجهزة</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition">
              <Users className="w-8 h-8 mb-4 text-yellow-300" />
              <h3 className="text-xl font-bold mb-3">مجتمع عالمي</h3>
              <p className="text-blue-100">ملايين المستخدمين حول العالم يثقون بنا</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition">
              <Shield className="w-8 h-8 mb-4 text-yellow-300" />
              <h3 className="text-xl font-bold mb-3">دعم 24/7</h3>
              <p className="text-blue-100">فريق دعم متاح في أي وقت لمساعدتك</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition">
              <Globe className="w-8 h-8 mb-4 text-yellow-300" />
              <h3 className="text-xl font-bold mb-3">دعم متعدد اللغات</h3>
              <p className="text-blue-100">التطبيق يدعم أكثر من 50 لغة</p>
            </div>

            <div className="bg-white bg-opacity-10 backdrop-blur-sm p-8 rounded-2xl border border-white border-opacity-20 hover:bg-opacity-20 transition">
              <TrendingUp className="w-8 h-8 mb-4 text-yellow-300" />
              <h3 className="text-xl font-bold mb-3">تحديثات مستمرة</h3>
              <p className="text-blue-100">ميزات جديدة وتحسينات أمان دورية</p>
            </div>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section id="support" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-blue-900 mb-4">الدعم والمساعدة</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نحن هنا لمساعدتك في أي وقت. تواصل معنا عبر أي من القنوات التالية وسنرد عليك في أسرع وقت
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Support Card 1 */}
            <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border border-blue-100 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">الهاتف</h3>
              <p className="text-gray-600 mb-4">اتصل بنا مباشرة</p>
              <a 
                href="tel:01070028368" 
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg transition font-medium"
              >
                01070028368
              </a>
            </div>

            {/* Support Card 2 */}
            <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border border-green-100 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">البريد الإلكتروني</h3>
              <p className="text-gray-600 mb-4">تواصل معنا عبر البريد</p>
              <a 
                href="mailto:mohamed93308997@gmail.com" 
                className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition font-medium text-sm"
              >
                البريد الفني
              </a>
            </div>

            {/* Support Card 3 */}
            <div className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border border-purple-100 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">مركز الدعم</h3>
              <p className="text-gray-600 mb-4">اطرح أسئلتك مباشرة</p>
              <button className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition font-medium">
                اذهب للمركز
              </button>
            </div>
          </div>

          {/* Contact Email Display */}
          <div className="mt-12 bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-2">تواصل معنا الآن</h3>
            <p className="text-blue-100 mb-6">البريد الإلكتروني للدعم الفني والاستفسارات:</p>
            <a 
              href="mailto:mohamed93308997@gmail.com"
              className="text-2xl font-bold text-white hover:text-blue-100 transition break-all block mb-6"
            >
              mohamed93308997@gmail.com
            </a>
            <div className="flex justify-center gap-4">
              <div className="text-left">
                <p className="text-blue-100 text-sm mb-1">رقم الهاتف:</p>
                <a href="tel:01070028368" className="text-xl font-bold hover:text-blue-100 transition">
                  01070028368
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">جاهز للبدء؟</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            انضم إلى ملايين المستخدمين الذين يثقون بـ Keeping Distances لحماية خصوصيتهم والتواصل بأمان تام
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-white text-blue-700 hover:bg-blue-50 gap-2">
              <Download className="w-5 h-5" />
              تحميل التطبيق الآن
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-800 gap-2">
              اعرف المزيد
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <Lock className="w-5 h-5 text-blue-900" />
                </div>
                <div>
                  <h3 className="font-bold">Keeping Distances</h3>
                  <p className="text-xs text-blue-200">تطبيق الدردشة الآمن</p>
                </div>
              </div>
              <p className="text-blue-200 text-sm">تطبيق الدردشة الآمن والموثوق الذي يحمي خصوصيتك</p>
            </div>

            <div>
              <h4 className="font-bold mb-4">المنتج</h4>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li><a href="#features" className="hover:text-white transition">الميزات</a></li>
                <li><a href="#privacy" className="hover:text-white transition">الخصوصية</a></li>
                <li><a href="#support" className="hover:text-white transition">الدعم</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الشركة</h4>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li><a href="#" className="hover:text-white transition">عن التطبيق</a></li>
                <li><a href="#" className="hover:text-white transition">الشروط والأحكام</a></li>
                <li><a href="#" className="hover:text-white transition">سياسة الخصوصية</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">التواصل</h4>
              <ul className="space-y-2 text-blue-200 text-sm">
                <li>
                  <a href="tel:01070028368" className="hover:text-white transition">
                    01070028368
                  </a>
                </li>
                <li>
                  <a href="mailto:mohamed93308997@gmail.com" className="hover:text-white transition">
                    البريد الفني
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-blue-200 text-sm">© 2026 Keeping Distances. جميع الحقوق محفوظة.</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <a href="#" className="text-blue-200 hover:text-white transition">تويتر</a>
                <a href="#" className="text-blue-200 hover:text-white transition">فيسبوك</a>
                <a href="#" className="text-blue-200 hover:text-white transition">إنستجرام</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
