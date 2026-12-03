# Target Geography – सुरुवातीची आवृत्ती

ही responsive website + installable PWA prototype आहे. ती मोबाइल आणि desktop browser मध्ये चालते.

## चालवण्याची पद्धत
1. ZIP extract करा.
2. `index.html` ब्राउझरमध्ये उघडा. (काही PWA सुविधा चालण्यासाठी local web server/HTTPS आवश्यक.)
3. Live lecture साठी Admin Panel मध्ये YouTube video/live URL जोडा.
4. PDF notes साठी थेट PDF URL जोडा.
5. ही demo आवृत्ती localStorage वापरते; जोडलेली माहिती त्याच browser/device मध्ये राहते.

## शून्य-खर्च MVP पुढील पायऱ्या
1. GitHub वर repository तयार करून हे files upload करा.
2. GitHub Pages किंवा Cloudflare Pages वर free hosting करा.
3. विद्यार्थी accounts, cross-device content sync आणि सुरक्षित admin access साठी पुढे Supabase/Firebase सारखा backend जोडा.
4. Android app साठी याच responsive web app ला Capacitor wrapper मध्ये रूपांतरित करून Android Studio मधून build करा.

## सध्याच्या आवृत्तीतील मर्यादा
- Real student/admin authentication नाही.
- Data cloud मध्ये sync होत नाही.
- Payment gateway नाही.
- YouTube embed public/unlisted video settings आणि YouTube restrictions वर अवलंबून आहे.
- Demo MCQ एक नमुना प्रश्न आहे.
- हा ZIP तयार website source आहे; सार्वजनिक वेबसाइट किंवा Play Store app आपोआप publish झालेली नाही.

## सुरक्षा
सार्वजनिक वापरापूर्वी admin panel ला authentication द्या. Secret keys कधीही frontend JavaScript मध्ये ठेवू नका. विद्यार्थ्यांची वैयक्तिक माहिती localStorage मध्ये साठवू नका.
