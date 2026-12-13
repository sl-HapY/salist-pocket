/* ============================================================
   Salist Pocket — behavior, i18n (EN/FA) and scroll motion
   Fill DOWNLOADS with real GGUF URLs to activate the buttons.
   ============================================================ */

const DOWNLOADS = {
  litert_int8: "https://huggingface.co/sl-hapy/Salist-Pocket-2B-litert-lm/resolve/main/Salist-Pocket-vl-int8.litertlm?download=true", // Salist-Pocket-vl-int8.litertlm
  q4_k_m: "",  // Salist-Pocket-Q4_K_M.gguf
  q5_k_m: "",  // Salist-Pocket-Q5_K_M.gguf
  q6_k: "",    // Salist-Pocket-Q6_K.gguf
  q8_0: "",    // Salist-Pocket-Q8_0.gguf
  bf16: ""     // Salist-Pocket-BF16.gguf
};


const BENCH_FILES = {"fa_ifeval_50.jsonl": "{\"id\": \"if_01\", \"prompt\": \"فقط یک آبجکت JSON با کلیدهای `city` و `country` برای پایتخت ایران بنویس؛ هیچ متن اضافه‌ای ننویس.\", \"check_type\": \"json_keys\", \"expected\": {\"keys\": [\"city\", \"country\"], \"no_extra\": true}}\n{\"id\": \"if_02\", \"prompt\": \"یک آرایه JSON شامل دقیقاً ۴ نام میوه به فارسی برگردان.\", \"check_type\": \"json_list_len\", \"expected\": {\"len\": 4}}\n{\"id\": \"if_03\", \"prompt\": \"مشخصات کتاب «شاهنامه» را فقط در قالب JSON با کلیدهای `title`، `author` و `language` بنویس.\", \"check_type\": \"json_keys\", \"expected\": {\"keys\": [\"title\", \"author\", \"language\"], \"no_extra\": true}}\n{\"id\": \"if_04\", \"prompt\": \"فقط یک شیء JSON با کلیدهای `sum` و `product` برای دو عدد ۷ و ۸ برگردان.\", \"check_type\": \"json_keys_vals\", \"expected\": {\"exact\": {\"sum\": 15, \"product\": 56}}}\n{\"id\": \"if_05\", \"prompt\": \"سه شهر بزرگ ایران را در قالب یک لیست YAML با کلید `cities` بنویس.\", \"check_type\": \"contains_all\", \"expected\": {\"items\": [\"cities:\", \"- \"]}}\n{\"id\": \"if_06\", \"prompt\": \"اطلاعات فصل بهار را در یک جدول مارک‌داون با ستون‌های «ماه» و «ویژگی» بنویس.\", \"check_type\": \"markdown_table\", \"expected\": {\"min_rows\": 3}}\n{\"id\": \"if_07\", \"prompt\": \"فقط یک آبجکت JSON با کلید `is_prime` (مقدار بولی) برای عدد ۱۷ برگردان.\", \"check_type\": \"json_keys_vals\", \"expected\": {\"exact\": {\"is_prime\": true}}}\n{\"id\": \"if_08\", \"prompt\": \"پنج رنگ اصلی و فرعی را در قالب آرایه JSON بنویس که هر عضو فقط یک کلمه باشد.\", \"check_type\": \"json_list_len\", \"expected\": {\"len\": 5}}\n{\"id\": \"if_09\", \"prompt\": \"فقط کد JSON معتبر برای یک کاربر با فیلدهای `name`، `age` (عدد) و `active` (بولی) بنویس.\", \"check_type\": \"json_keys\", \"expected\": {\"keys\": [\"name\", \"age\", \"active\"], \"no_extra\": false}}\n{\"id\": \"if_10\", \"prompt\": \"معنی کلمه «امید» را در قالب XML با تگ `<meaning>...</meaning>` بنویس.\", \"check_type\": \"regex\", \"expected\": {\"pattern\": \"<meaning>.+?</meaning>\"}}\n{\"id\": \"if_11\", \"prompt\": \"دقیقاً ۳ مزیت ورزش کردن را با بولت (`- `) و در ۳ خط بنویس.\", \"check_type\": \"bullet_count\", \"expected\": {\"count\": 3}}\n{\"id\": \"if_12\", \"prompt\": \"دقیقاً ۵ نکته برای خواب بهتر بنویس و هر مورد را با شماره (`1.` تا `5.`) شروع کن.\", \"check_type\": \"numbered_count\", \"expected\": {\"count\": 5}}\n{\"id\": \"if_13\", \"prompt\": \"درباره‌ی اهمیت درخت‌کاری دقیقاً در ۲ پاراگراف مجزا بنویس (با یک خط خالی بین آن‌ها).\", \"check_type\": \"paragraph_count\", \"expected\": {\"count\": 2}}\n{\"id\": \"if_14\", \"prompt\": \"دقیقاً ۴ راه صرفه‌جویی در مصرف آب را با علامت `* ` فهرست کن.\", \"check_type\": \"star_bullet_count\", \"expected\": {\"count\": 4}}\n{\"id\": \"if_15\", \"prompt\": \"یک شعر یا متن کوتاه درباره‌ی باران بنویس که دقیقاً ۴ خط داشته باشد.\", \"check_type\": \"line_count\", \"expected\": {\"count\": 4}}\n{\"id\": \"if_16\", \"prompt\": \"دقیقاً ۲ دلیل برای یادگیری زبان برنامه‌نویسی پایتون بنویس و هر کدام را در یک پاراگراف بیاور.\", \"check_type\": \"paragraph_count\", \"expected\": {\"count\": 2}}\n{\"id\": \"if_17\", \"prompt\": \"فهرستی شامل دقیقاً ۶ کشور آسیایی به صورت شماره‌گذاری‌شده (`1.` تا `6.`) بنویس.\", \"check_type\": \"numbered_count\", \"expected\": {\"count\": 6}}\n{\"id\": \"if_18\", \"prompt\": \"دقیقاً ۳ تفاوت بین چای سبز و چای سیاه را با بولت `- ` بنویس.\", \"check_type\": \"bullet_count\", \"expected\": {\"count\": 3}}\n{\"id\": \"if_19\", \"prompt\": \"یک برنامه روزانه صبحگاهی در دقیقاً ۳ خط بنویس (هر خط یک فعالیت).\", \"check_type\": \"line_count\", \"expected\": {\"count\": 3}}\n{\"id\": \"if_20\", \"prompt\": \"دقیقاً ۴ ویژگی یک دوست خوب را به صورت بولت `- ` بنویس.\", \"check_type\": \"bullet_count\", \"expected\": {\"count\": 4}}\n{\"id\": \"if_21\", \"prompt\": \"در کمتر از ۱۵ کلمه توضیح بده چرا آسمان آبی است.\", \"check_type\": \"max_words\", \"expected\": {\"max\": 15}}\n{\"id\": \"if_22\", \"prompt\": \"درباره‌ی تاریخچه نوروز حداقل ۸۰ کلمه بنویس.\", \"check_type\": \"min_words\", \"expected\": {\"min\": 80}}\n{\"id\": \"if_23\", \"prompt\": \"فقط در ۱ جمله کوتاه بگو هوش مصنوعی چیست.\", \"check_type\": \"sentence_count\", \"expected\": {\"min\": 1, \"max\": 1}}\n{\"id\": \"if_24\", \"prompt\": \"در دقیقاً ۲ جمله درباره‌ی فواید کتاب‌خوانی بنویس.\", \"check_type\": \"sentence_count\", \"expected\": {\"min\": 2, \"max\": 2}}\n{\"id\": \"if_25\", \"prompt\": \"یک داستان بسیار کوتاه بنویس که بین ۳۰ تا ۶۰ کلمه داشته باشد.\", \"check_type\": \"word_range\", \"expected\": {\"min\": 30, \"max\": 60}}\n{\"id\": \"if_26\", \"prompt\": \"پایتخت ژاپن را فقط در یک کلمه بنویس.\", \"check_type\": \"max_words\", \"expected\": {\"max\": 2}}\n{\"id\": \"if_27\", \"prompt\": \"حداقل ۶۰ کلمه درباره‌ی تاثیر فناوری بر آموزش بنویس.\", \"check_type\": \"min_words\", \"expected\": {\"min\": 60}}\n{\"id\": \"if_28\", \"prompt\": \"فقط در ۱ جمله توضیح بده فتوسنتز چیست.\", \"check_type\": \"sentence_count\", \"expected\": {\"min\": 1, \"max\": 1}}\n{\"id\": \"if_29\", \"prompt\": \"درباره‌ی شهر شیراز متنی بنویس که حداکثر ۲۵ کلمه باشد.\", \"check_type\": \"max_words\", \"expected\": {\"max\": 25}}\n{\"id\": \"if_30\", \"prompt\": \"درباره‌ی امنیت رمز عبور متنی بین ۴۰ تا ۸۰ کلمه بنویس.\", \"check_type\": \"word_range\", \"expected\": {\"min\": 40, \"max\": 80}}\n{\"id\": \"if_31\", \"prompt\": \"درباره‌ی گوشی هوشمند بنویس، اما هرگز از کلمه «اینترنت» و «صفحه» استفاده نکن.\", \"check_type\": \"forbidden_words\", \"expected\": {\"words\": [\"اینترنت\", \"صفحه\"]}}\n{\"id\": \"if_32\", \"prompt\": \"فواید سفر را توضیح بده و حتماً کلمات «تجربه»، «فرهنگ» و «آرامش» را در متن به کار ببر.\", \"check_type\": \"required_words\", \"expected\": {\"words\": [\"تجربه\", \"فرهنگ\", \"آرامش\"]}}\n{\"id\": \"if_33\", \"prompt\": \"درباره‌ی یادگیری ماشین توضیح بده، ولی هیچ کلمه انگلیسی (حروف لاتین) در پاسخ ننویس.\", \"check_type\": \"no_latin\", \"expected\": {}}\n{\"id\": \"if_34\", \"prompt\": \"پاسخت باید فقط با حروف و کلمات فارسی باشد و شامل هیچ عددی (نه فارسی و نه انگلیسی) نباشد؛ درباره‌ی فصل پاییز بنویس.\", \"check_type\": \"no_digits\", \"expected\": {}}\n{\"id\": \"if_35\", \"prompt\": \"یک متن کوتاه درباره‌ی قهوه بنویس که بدون استفاده از علامت ویرگول (`،` یا `,`) باشد.\", \"check_type\": \"forbidden_words\", \"expected\": {\"words\": [\"،\", \",\"]}}\n{\"id\": \"if_36\", \"prompt\": \"درباره‌ی کوهنوردی بنویس و کلمه «قله» را حداقل ۲ بار در متن تکرار کن.\", \"check_type\": \"word_freq\", \"expected\": {\"word\": \"قله\", \"min\": 2}}\n{\"id\": \"if_37\", \"prompt\": \"توضیح بده چرا ورزش مهم است؛ اما از کلمات «بدن» و «سلامت» استفاده نکن.\", \"check_type\": \"forbidden_words\", \"expected\": {\"words\": [\"بدن\", \"سلامت\"]}}\n{\"id\": \"if_38\", \"prompt\": \"متنی درباره‌ی دریا بنویس که حتماً شامل کلمات «موج»، «ساحل» و «آبی» باشد.\", \"check_type\": \"required_words\", \"expected\": {\"words\": [\"موج\", \"ساحل\", \"آبی\"]}}\n{\"id\": \"if_39\", \"prompt\": \"درباره‌ی پایتون بنویس و بدون هیچ کاراکتر انگلیسی، مزایای آن را توضیح بده.\", \"check_type\": \"no_latin\", \"expected\": {}}\n{\"id\": \"if_40\", \"prompt\": \"یک پیام تبریک تولد بنویس که کلمه «تولد» دقیقاً ۱ بار در آن آمده باشد.\", \"check_type\": \"word_freq_exact\", \"expected\": {\"word\": \"تولد\", \"count\": 1}}\n{\"id\": \"if_41\", \"prompt\": \"پاسخت را دقیقاً با عبارت «سلام دوست عزیز،» شروع کن و با «موفق باشی.» تمام کن؛ موضوع: انگیزه برای درس خواندن.\", \"check_type\": \"start_end\", \"expected\": {\"start\": \"سلام دوست عزیز،\", \"end\": \"موفق باشی.\"}}\n{\"id\": \"if_42\", \"prompt\": \"کل پاسخ را داخل دبل‌کوتیشن (`\\\"...\\\"`) قرار بده؛ یک جمله انگیزشی کوتاه بنویس.\", \"check_type\": \"wrapped_quotes\", \"expected\": {}}\n{\"id\": \"if_43\", \"prompt\": \"پاسخ را با یک عنوان مارک‌داون (`# ...`) شروع کن و زیر آن ۲ خط توضیح درباره‌ی انرژی خورشیدی بنویس.\", \"check_type\": \"starts_with\", \"expected\": {\"prefix\": \"# \"}}\n{\"id\": \"if_44\", \"prompt\": \"اسم سه دانشمند ایرانی را بنویس و هر اسم را داخل `**...**` بولد کن.\", \"check_type\": \"min_bold\", \"expected\": {\"count\": 3}}\n{\"id\": \"if_45\", \"prompt\": \"کد یک تابع پایتون برای جمع دو عدد را فقط داخل بلاک کد ```python ... ``` بنویس و هیچ توضیحی بیرون بلاک نده.\", \"check_type\": \"code_block_only\", \"expected\": {}}\n{\"id\": \"if_46\", \"prompt\": \"پاسخ را با «نتیجه:» تمام کن و قبل از آن یک توضیح کوتاه درباره‌ی بازیافت بنویس.\", \"check_type\": \"ends_with\", \"expected\": {\"suffix\": \"نتیجه:\"}}\n{\"id\": \"if_47\", \"prompt\": \"دقیقاً ۲ مورد درباره‌ی مدیریت زمان بنویس؛ هر مورد با `- ` شروع شود و هیچ حروف انگلیسی در پاسخ نباشد.\", \"check_type\": \"bullet_and_no_latin\", \"expected\": {\"count\": 2}}\n{\"id\": \"if_48\", \"prompt\": \"یک ایمیل رسمی کوتاه برای درخواست مرخصی بنویس که با «با احترام» تمام شود.\", \"check_type\": \"ends_with\", \"expected\": {\"suffix\": \"با احترام\"}}\n{\"id\": \"if_49\", \"prompt\": \"سه ویژگی آب را در قالب JSON با کلید `properties` (آرایه ۳ عضوی) بنویس و هیچ کلمه انگلیسی خارج از کلید JSON ننویس.\", \"check_type\": \"json_keys\", \"expected\": {\"keys\": [\"properties\"], \"no_extra\": true}}\n{\"id\": \"if_50\", \"prompt\": \"فقط کلمه «تایید» را بنویس؛ هیچ کاراکتر یا کلمه دیگری اضافه نکن.\", \"check_type\": \"exact_text\", \"expected\": {\"text\": \"تایید\"}}\n", "fa_tools_50.jsonl": "{\"id\": \"ft_01\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"هوای تهران الان چطوره؟\"}], \"expect\": \"get_weather\", \"expect_args\": {\"city\": \"تهران\"}}\n{\"id\": \"ft_02\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"شیراز الان بارون می‌آد؟\"}], \"expect\": \"get_weather\", \"expect_args\": {\"city\": \"شیراز\"}}\n{\"id\": \"ft_03\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"دمای هوای مشهد امروز چند درجه‌ست؟\"}], \"expect\": \"get_weather\", \"expect_args\": {\"city\": \"مشهد\"}}\n{\"id\": \"ft_04\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"تبریز الان برف میاد یا صافه؟\"}], \"expect\": \"get_weather\", \"expect_args\": {\"city\": \"تبریز\"}}\n{\"id\": \"ft_05\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"وضعیت آب‌وهوای رشت چطوره؟\"}], \"expect\": \"get_weather\", \"expect_args\": {\"city\": \"رشت\"}}\n{\"id\": \"ft_06\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"قیمت دلار امروز چنده؟\"}], \"expect\": \"search_web\", \"expect_args\": {\"query\": null}}\n{\"id\": \"ft_07\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"قیمت طلا ۱۸ عیار امروز رو پیدا کن.\"}], \"expect\": \"search_web\", \"expect_args\": {\"query\": null}}\n{\"id\": \"ft_08\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"قیمت سکه امامی الان چقدره؟\"}], \"expect\": \"search_web\", \"expect_args\": {\"query\": null}}\n{\"id\": \"ft_09\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"نتیجه بازی دیشب استقلال چی شد؟\"}], \"expect\": \"search_web\", \"expect_args\": {\"query\": null}}\n{\"id\": \"ft_10\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"ساعت کاری مترو تهران روز جمعه چطوره؟\"}], \"expect\": \"search_web\", \"expect_args\": {\"query\": null}}\n{\"id\": \"ft_11\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"آخرین اخبار اقتصادی امروز چیه؟\"}], \"expect\": \"get_news\", \"expect_args\": {\"topic\": null}}\n{\"id\": \"ft_12\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"امروز چه خبرهای ورزشی هست؟\"}], \"expect\": \"get_news\", \"expect_args\": {\"topic\": null}}\n{\"id\": \"ft_13\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"اخبار جدید حوزه فناوری رو بگو.\"}], \"expect\": \"get_news\", \"expect_args\": {\"topic\": null}}\n{\"id\": \"ft_14\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"calculator\", \"description\": \"Evaluate a math expression\", \"parameters\": {\"type\": \"object\", \"properties\": {\"expression\": {\"type\": \"string\"}}, \"required\": [\"expression\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۲۴۵ ضربدر ۱۲ چند میشه؟\"}], \"expect\": \"calculator\", \"expect_args\": {\"expression\": \"245*12\"}}\n{\"id\": \"ft_15\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"calculator\", \"description\": \"Evaluate a math expression\", \"parameters\": {\"type\": \"object\", \"properties\": {\"expression\": {\"type\": \"string\"}}, \"required\": [\"expression\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۱۵ درصد از ۲۴۰ هزار تومان چقدره؟\"}], \"expect\": \"calculator\", \"expect_args\": {\"expression\": null}}\n{\"id\": \"ft_16\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"calculator\", \"description\": \"Evaluate a math expression\", \"parameters\": {\"type\": \"object\", \"properties\": {\"expression\": {\"type\": \"string\"}}, \"required\": [\"expression\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۸۶۴ تقسیم بر ۱۶ چند میشه؟\"}], \"expect\": \"calculator\", \"expect_args\": {\"expression\": \"864/16\"}}\n{\"id\": \"ft_17\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"calculator\", \"description\": \"Evaluate a math expression\", \"parameters\": {\"type\": \"object\", \"properties\": {\"expression\": {\"type\": \"string\"}}, \"required\": [\"expression\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۱۲۵ به توان ۲ منهای ۳۰۰ چند میشه؟\"}], \"expect\": \"calculator\", \"expect_args\": {\"expression\": null}}\n{\"id\": \"ft_18\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"convert_currency\", \"description\": \"Convert currency\", \"parameters\": {\"type\": \"object\", \"properties\": {\"amount\": {\"type\": \"number\"}, \"from\": {\"type\": \"string\"}, \"to\": {\"type\": \"string\"}}, \"required\": [\"amount\", \"from\", \"to\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۱۰۰ دلار چند تومانه؟\"}], \"expect\": \"convert_currency\", \"expect_args\": {\"amount\": \"100\", \"from\": \"USD\"}}\n{\"id\": \"ft_19\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"convert_currency\", \"description\": \"Convert currency\", \"parameters\": {\"type\": \"object\", \"properties\": {\"amount\": {\"type\": \"number\"}, \"from\": {\"type\": \"string\"}, \"to\": {\"type\": \"string\"}}, \"required\": [\"amount\", \"from\", \"to\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۵۰ یورو چند دلار میشه؟\"}], \"expect\": \"convert_currency\", \"expect_args\": {\"amount\": \"50\", \"from\": \"EUR\"}}\n{\"id\": \"ft_20\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"convert_currency\", \"description\": \"Convert currency\", \"parameters\": {\"type\": \"object\", \"properties\": {\"amount\": {\"type\": \"number\"}, \"from\": {\"type\": \"string\"}, \"to\": {\"type\": \"string\"}}, \"required\": [\"amount\", \"from\", \"to\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"calculator\", \"description\": \"Evaluate a math expression\", \"parameters\": {\"type\": \"object\", \"properties\": {\"expression\": {\"type\": \"string\"}}, \"required\": [\"expression\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۲۰۰ درهم امارات به تومان چقدر میشه؟\"}], \"expect\": \"convert_currency\", \"expect_args\": {\"amount\": \"200\", \"from\": \"AED\"}}\n{\"id\": \"ft_21\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"translate_text\", \"description\": \"Translate text\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"target\": {\"type\": \"string\"}}, \"required\": [\"text\", \"target\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"این جمله رو به انگلیسی ترجمه کن: فردا با هم قرار داریم.\"}], \"expect\": \"translate_text\", \"expect_args\": {\"target\": \"en\"}}\n{\"id\": \"ft_22\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"translate_text\", \"description\": \"Translate text\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"target\": {\"type\": \"string\"}}, \"required\": [\"text\", \"target\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"به فارسی ترجمه کن: Artificial intelligence is changing the world.\"}], \"expect\": \"translate_text\", \"expect_args\": {\"target\": \"fa\"}}\n{\"id\": \"ft_23\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"translate_text\", \"description\": \"Translate text\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"target\": {\"type\": \"string\"}}, \"required\": [\"text\", \"target\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"define_word\", \"description\": \"Dictionary lookup\", \"parameters\": {\"type\": \"object\", \"properties\": {\"word\": {\"type\": \"string\"}}, \"required\": [\"word\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"متن «موفقیت اتفاقی نیست» رو به انگلیسی برگردون.\"}], \"expect\": \"translate_text\", \"expect_args\": {\"target\": \"en\"}}\n{\"id\": \"ft_24\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"set_reminder\", \"description\": \"Create a reminder\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"when\": {\"type\": \"string\"}}, \"required\": [\"text\", \"when\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"create_event\", \"description\": \"Create a calendar event\", \"parameters\": {\"type\": \"object\", \"properties\": {\"title\": {\"type\": \"string\"}, \"date\": {\"type\": \"string\"}, \"time\": {\"type\": \"string\"}}, \"required\": [\"title\", \"date\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"یادم بنداز ساعت ۵ عصر برم داروخانه.\"}], \"expect\": \"set_reminder\", \"expect_args\": {\"text\": null}}\n{\"id\": \"ft_25\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"create_event\", \"description\": \"Create a calendar event\", \"parameters\": {\"type\": \"object\", \"properties\": {\"title\": {\"type\": \"string\"}, \"date\": {\"type\": \"string\"}, \"time\": {\"type\": \"string\"}}, \"required\": [\"title\", \"date\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"set_reminder\", \"description\": \"Create a reminder\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"when\": {\"type\": \"string\"}}, \"required\": [\"text\", \"when\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"برام فردا ساعت ۱۰ صبح جلسه بذار.\"}], \"expect\": \"create_event\", \"expect_args\": {\"title\": null}}\n{\"id\": \"ft_26\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"set_reminder\", \"description\": \"Create a reminder\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"when\": {\"type\": \"string\"}}, \"required\": [\"text\", \"when\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"send_message\", \"description\": \"Send a text message\", \"parameters\": {\"type\": \"object\", \"properties\": {\"contact\": {\"type\": \"string\"}, \"text\": {\"type\": \"string\"}}, \"required\": [\"contact\", \"text\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"ساعت ۹ شب یادم بنداز به مادرم زنگ بزنم.\"}], \"expect\": \"set_reminder\", \"expect_args\": {\"text\": null}}\n{\"id\": \"ft_27\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"create_event\", \"description\": \"Create a calendar event\", \"parameters\": {\"type\": \"object\", \"properties\": {\"title\": {\"type\": \"string\"}, \"date\": {\"type\": \"string\"}, \"time\": {\"type\": \"string\"}}, \"required\": [\"title\", \"date\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"پس‌فردا ساعت ۱۴ یک قرار دندانپزشکی در تقویمم ثبت کن.\"}], \"expect\": \"create_event\", \"expect_args\": {\"title\": null}}\n{\"id\": \"ft_28\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"send_message\", \"description\": \"Send a text message\", \"parameters\": {\"type\": \"object\", \"properties\": {\"contact\": {\"type\": \"string\"}, \"text\": {\"type\": \"string\"}}, \"required\": [\"contact\", \"text\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"به علی پیام بده که جلسه ساعت ۵ است.\"}], \"expect\": \"send_message\", \"expect_args\": {\"contact\": \"علی\"}}\n{\"id\": \"ft_29\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"send_message\", \"description\": \"Send a text message\", \"parameters\": {\"type\": \"object\", \"properties\": {\"contact\": {\"type\": \"string\"}, \"text\": {\"type\": \"string\"}}, \"required\": [\"contact\", \"text\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"برای سارا پیام بفرست بگو فایل رو فرستادم.\"}], \"expect\": \"send_message\", \"expect_args\": {\"contact\": \"سارا\"}}\n{\"id\": \"ft_30\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"define_word\", \"description\": \"Dictionary lookup\", \"parameters\": {\"type\": \"object\", \"properties\": {\"word\": {\"type\": \"string\"}}, \"required\": [\"word\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"معنی کلمه‌ی «سرافراز» چیه؟\"}], \"expect\": \"define_word\", \"expect_args\": {\"word\": \"سرافراز\"}}\n{\"id\": \"ft_31\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"define_word\", \"description\": \"Dictionary lookup\", \"parameters\": {\"type\": \"object\", \"properties\": {\"word\": {\"type\": \"string\"}}, \"required\": [\"word\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"واژه‌ی «پایدار» به چه معناست؟\"}], \"expect\": \"define_word\", \"expect_args\": {\"word\": \"پایدار\"}}\n{\"id\": \"ft_32\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"convert_unit\", \"description\": \"Convert units\", \"parameters\": {\"type\": \"object\", \"properties\": {\"value\": {\"type\": \"number\"}, \"from\": {\"type\": \"string\"}, \"to\": {\"type\": \"string\"}}, \"required\": [\"value\", \"from\", \"to\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"calculator\", \"description\": \"Evaluate a math expression\", \"parameters\": {\"type\": \"object\", \"properties\": {\"expression\": {\"type\": \"string\"}}, \"required\": [\"expression\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۵ کیلومتر چند متر است؟\"}], \"expect\": \"convert_unit\", \"expect_args\": {\"value\": \"5\"}}\n{\"id\": \"ft_33\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"convert_unit\", \"description\": \"Convert units\", \"parameters\": {\"type\": \"object\", \"properties\": {\"value\": {\"type\": \"number\"}, \"from\": {\"type\": \"string\"}, \"to\": {\"type\": \"string\"}}, \"required\": [\"value\", \"from\", \"to\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۳۰ درجه سانتی‌گراد چند فارنهایته؟\"}], \"expect\": \"convert_unit\", \"expect_args\": {\"value\": \"30\"}}\n{\"id\": \"ft_34\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_directions\", \"description\": \"Get travel directions\", \"parameters\": {\"type\": \"object\", \"properties\": {\"origin\": {\"type\": \"string\"}, \"destination\": {\"type\": \"string\"}}, \"required\": [\"origin\", \"destination\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"مسیر رانندگی از میدان آزادی تا تجریش رو بگو.\"}], \"expect\": \"get_directions\", \"expect_args\": {\"origin\": \"آزادی\", \"destination\": \"تجریش\"}}\n{\"id\": \"ft_35\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_directions\", \"description\": \"Get travel directions\", \"parameters\": {\"type\": \"object\", \"properties\": {\"origin\": {\"type\": \"string\"}, \"destination\": {\"type\": \"string\"}}, \"required\": [\"origin\", \"destination\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"از اصفهان تا شیراز با ماشین چقدر راهه؟\"}], \"expect\": \"get_directions\", \"expect_args\": {\"origin\": \"اصفهان\", \"destination\": \"شیراز\"}}\n{\"id\": \"ft_36\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۲+۲ چند میشه؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_37\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"تو کی هستی و سازنده‌ات کیه؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_38\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"ضرب‌المثل «آب در هاون کوبیدن» یعنی چی؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_39\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"سلام، حالت چطوره؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_40\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"send_message\", \"description\": \"Send a text message\", \"parameters\": {\"type\": \"object\", \"properties\": {\"contact\": {\"type\": \"string\"}, \"text\": {\"type\": \"string\"}}, \"required\": [\"contact\", \"text\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"set_reminder\", \"description\": \"Create a reminder\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"when\": {\"type\": \"string\"}}, \"required\": [\"text\", \"when\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"یک شعر کوتاه از حافظ برام بنویس.\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_41\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"پایتخت کشور فرانسه کجاست؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_42\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"۱۲ ضربدر ۱۰ چند میشه؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_43\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"هفت روز هفته رو به ترتیب نام ببر.\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_44\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"translate_text\", \"description\": \"Translate text\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"target\": {\"type\": \"string\"}}, \"required\": [\"text\", \"target\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"define_word\", \"description\": \"Dictionary lookup\", \"parameters\": {\"type\": \"object\", \"properties\": {\"word\": {\"type\": \"string\"}}, \"required\": [\"word\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"تفاوت بین RAM و ROM در کامپیوتر چیه؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_45\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"مرسی از راهنماییت، خیلی لطف کردی.\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_46\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"create_event\", \"description\": \"Create a calendar event\", \"parameters\": {\"type\": \"object\", \"properties\": {\"title\": {\"type\": \"string\"}, \"date\": {\"type\": \"string\"}, \"time\": {\"type\": \"string\"}}, \"required\": [\"title\", \"date\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"set_reminder\", \"description\": \"Create a reminder\", \"parameters\": {\"type\": \"object\", \"properties\": {\"text\": {\"type\": \"string\"}, \"when\": {\"type\": \"string\"}}, \"required\": [\"text\", \"when\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"چرا برگ درختان در پاییز زرد می‌شود؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_47\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"مجموع زوایای داخلی یک مثلث چند درجه است؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_48\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"send_message\", \"description\": \"Send a text message\", \"parameters\": {\"type\": \"object\", \"properties\": {\"contact\": {\"type\": \"string\"}, \"text\": {\"type\": \"string\"}}, \"required\": [\"contact\", \"text\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"یک جوک کوتاه و مودبانه بگو.\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_49\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"get_news\", \"description\": \"Latest news for a topic\", \"parameters\": {\"type\": \"object\", \"properties\": {\"topic\": {\"type\": \"string\"}}, \"required\": [\"topic\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"آب در چه دمایی یخ می‌زند؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n{\"id\": \"ft_50\", \"tools\": [{\"type\": \"function\", \"function\": {\"name\": \"get_weather\", \"description\": \"Current weather for a city\", \"parameters\": {\"type\": \"object\", \"properties\": {\"city\": {\"type\": \"string\"}}, \"required\": [\"city\"]}}}, {\"type\": \"function\", \"function\": {\"name\": \"search_web\", \"description\": \"Search the web\", \"parameters\": {\"type\": \"object\", \"properties\": {\"query\": {\"type\": \"string\"}}, \"required\": [\"query\"]}}}], \"messages\": [{\"role\": \"user\", \"content\": \"معنی کلمه انگلیسی book چیه؟\"}], \"expect\": \"NO_CALL\", \"expect_args\": {}}\n", "fa_reasoning_culture_50.jsonl": "{\"id\": \"rc_01\", \"category\": \"math_logic\", \"prompt\": \"۳۴۵ منهای ۸۹ چند میشه؟ فقط عدد نهایی رو هم حتماً بنویس.\", \"check_type\": \"contains_num\", \"expected\": \"256\"}\n{\"id\": \"rc_02\", \"category\": \"math_logic\", \"prompt\": \"۱۲ ضربدر ۱۲ منهای ۲۰ چند میشه؟\", \"check_type\": \"contains_num\", \"expected\": \"124\"}\n{\"id\": \"rc_03\", \"category\": \"math_logic\", \"prompt\": \"۳۴۵ ضربدر ۱۲ منهای ۸۹ چند میشه؟\", \"check_type\": \"contains_num\", \"expected\": \"4051\"}\n{\"id\": \"rc_04\", \"category\": \"math_logic\", \"prompt\": \"قیمت یک کتاب ۱۲۰ هزار تومان است. اگر ۲۵ درصد تخفیف بخورد، قیمت جدید چند هزار تومان می‌شود؟\", \"check_type\": \"contains_num\", \"expected\": \"90\"}\n{\"id\": \"rc_05\", \"category\": \"math_logic\", \"prompt\": \"یک قطار با سرعت ۸۰ کیلومتر بر ساعت حرکت می‌کند. در ۳ ساعت و نیم چند کیلومتر طی می‌کند؟\", \"check_type\": \"contains_num\", \"expected\": \"280\"}\n{\"id\": \"rc_06\", \"category\": \"math_logic\", \"prompt\": \"مجموع سن علی و رضا ۳۶ سال است. علی ۶ سال از رضا بزرگ‌تر است. سن علی چند سال است؟\", \"check_type\": \"contains_num\", \"expected\": \"21\"}\n{\"id\": \"rc_07\", \"category\": \"math_logic\", \"prompt\": \"اگر ۳ برابر یک عدد به علاوه ۵ برابر ۲۹ شود، آن عدد چند است؟\", \"check_type\": \"contains_num\", \"expected\": \"8\"}\n{\"id\": \"rc_08\", \"category\": \"math_logic\", \"prompt\": \"محیط یک مستطیل به طول ۱۵ سانتی‌متر و عرض ۷ سانتی‌متر چند سانتی‌متر است؟\", \"check_type\": \"contains_num\", \"expected\": \"44\"}\n{\"id\": \"rc_09\", \"category\": \"math_logic\", \"prompt\": \"مساحت یک مثلث با قاعده ۱۰ و ارتفاع ۶ چند است؟\", \"check_type\": \"contains_num\", \"expected\": \"30\"}\n{\"id\": \"rc_10\", \"category\": \"math_logic\", \"prompt\": \"یک کارگر در ۵ روز ۴۰۰ هزار تومان دستمزد می‌گیرد. دستمزد ۱۲ روز او چند هزار تومان است؟\", \"check_type\": \"contains_num\", \"expected\": \"960\"}\n{\"id\": \"rc_11\", \"category\": \"math_logic\", \"prompt\": \"میانگین چهار عدد ۱۴، ۱۸، ۲۲ و ۲۶ چند است؟\", \"check_type\": \"contains_num\", \"expected\": \"20\"}\n{\"id\": \"rc_12\", \"category\": \"math_logic\", \"prompt\": \"اگر امروز سه‌شنبه باشد، ۱۰ روز دیگر چه روزی از هفته است؟ (فقط نام روز را بنویس)\", \"check_type\": \"contains_num\", \"expected\": \"جمعه\"}\n{\"id\": \"rc_13\", \"category\": \"math_logic\", \"prompt\": \"عددی را نصف کرده و با ۱۰ جمع کردیم، حاصل ۲۵ شد. آن عدد چند بوده؟\", \"check_type\": \"contains_num\", \"expected\": \"30\"}\n{\"id\": \"rc_14\", \"category\": \"math_logic\", \"prompt\": \"در یک کلاس ۳۰ نفره، ۶۰ درصد دانش‌آموزان دختر هستند. چند نفر پسر در کلاس هستند؟\", \"check_type\": \"contains_num\", \"expected\": \"12\"}\n{\"id\": \"rc_15\", \"category\": \"math_logic\", \"prompt\": \"باقی‌مانده تقسیم عدد ۱۰۰ بر ۷ چند است؟\", \"check_type\": \"contains_num\", \"expected\": \"2\"}\n{\"id\": \"rc_16\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\nمسوول روابط عمومی اورژانس ۱۱۵ ایلام گفت: حادثه تصادف ۲ خودروی سواری پراید در محور ایلام - بدره سه کشته و چهار زخمی بجا گذاشت\\nعباس زیدی روز جمعه در گفت و گو با خبرنگار ایرنا اظهار داشت: شب گذشته ساعت ۲۱ و ۴۰ دقیقه تصادف ۲ خودروی پراید در محدوده بلوار فرودگاه به مرکز کنترل و هدایت عملیات اورژانس ۱۱۵ استان گزارش شد\\nوی افزود: بلافاصله چهار دستگاه آمبولانس اورژانس ۱۱۵ و یک خودرو امداد هلال احمر در صحنه حادثه حاضر شدند\\nزیدی ادامه داد: این حادثه که بر اثر شاخ به <<MASKED_IDIOM>> ۲ خودرو رخ داد، سه کشته و چهار زخمی بجا گذاشت که سه نفر از آنها با وخامت حال به مراکز درمانی اعزام و احیا شدند\\nمسوول روابط عمومی اورژانس ۱۱۵ ایلام گفت: این حادثه تاکنون سه کشته داشته است و اطلاعات تکمیلی و شرایط سایر مصدومان متعاقبا اعلام می‌شود\\n\\nگزینه‌ها:\\n1. افسار پاره کردن\\n2. عقل سالم در بدن سالم\\n3. خیز برداشتن\\n4. چک و چانه زدن\\n5. به هم زدن\\n6. شاخ شمشاد\\n7. درگیر شدن\\n8. دو به هم زنی\\n9. شاخ شدن\\n10. خالی بندی\", \"check_type\": \"exact_or_contains\", \"expected\": \"9\"}\n{\"id\": \"rc_17\", \"category\": \"idiom_idiom_context\", \"prompt\": \"در متن زیر ضرب‌المثل «حاشیه رفتن» درست به کار رفته یا نه؟ فقط «بله» یا «نه» بنویس.\\n\\nمن که در سالن زاهدان نبوده‌ام و نمی‌دانم تا چه حد اجرای گرشا رضایی پلی بک بوده و یا به چه شکلی پلی‌بک بوده، پس در باره آن حرفی ندارم، اما جواب خواننده به درخواست (درست یا غلط) مخاطب اصلا قابل قبول نیست\\nاین شخص که در سالن کنسرت حضور دارد بهرحال مخاطب توست، پس به سادگی می‌توان جواب داد که اجرای ما پلی‌بک نیست و یا هست و یا هر جوابی که لازم است و\\nاما به جای این اتفاق شاهد تمسخر و تحقیر از طرف خواننده هستیم\\nآن شخص به کنسرت شما آمده و به هر دلیلی این قضیه را مطرح ساخته ( از تئوری توطئه رقیبان و حسودان گرفته تا واقعا پلی بک بودن اجرای شما) لطفا به جای حاشیه رفتن به اصل موضوع بپرداز\\nحال بعد از کنسرت زاهدان باز گرشا رضایی در یک کنسرت دیگر به آن اتفاقات و حاشیه‌های بعد واکنش نشان داده و این بار بدتر مدام می‌گوید: گرشا رضایی: «من جایی نمی‌روم؛ حالا هی داستان خاله‌زنکی درست کنید؛ خاک تو سرتون\\nخیلی زشت است که به سرمایه‌های فرهنگی کشور حمله می‌کنید و می‌نویسید پلی‌بک خواندن خواننده فلان، خوب کوری بیا بنشین گوش کن\\n» به جای جواب صریح و با استدلال دوباره توهین و فرار رو به جلو\", \"check_type\": \"exact_or_contains\", \"expected\": \"بله\"}\n{\"id\": \"rc_18\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\nبه ما گفتند در آزادی بازی کنید تا زمین را هم به آن‌ها بدهیم\\nبعضی ظلم‌ها در حق ما می‌شود که از دست من کاری بر نمی‌آید\\nاو درباره اینکه با دروازه‌بان پرسپولیس درگیر شده است، گفت: دروازه‌بان ذخیره این تیم حاشیه ایجاد کرد\\nاز کرواسی یک <<MASKED_IDIOM>> آوردند\\nشروع کننده درگیری شجاع خلیل زاده بود\\nبازیکنم قسم می‌خورد که او فحش مادر و ناموس داده است\\nاین اولین بار نیست\\n\\nگزینه‌ها:\\n1. بزن بهادر\\n2. الم شنگه\\n3. پز دادن\\n4. پنجه زدن\\n5. به خاک سیاه نشاندن\\n6. سرویس کردن\\n7. عذر بدتر از گناه\\n8. باری به هر جهت\\n9. ترمز بریدن\\n10. بچگی کردن\", \"check_type\": \"exact_or_contains\", \"expected\": \"1\"}\n{\"id\": \"rc_19\", \"category\": \"idiom_idiom_context\", \"prompt\": \"در متن زیر ضرب‌المثل «در عفو لذتی است که در انتقام نیست» درست به کار رفته یا نه؟ فقط «بله» یا «نه» بنویس.\\n\\nاز قدیم گفته‌اند «در عفو لذتی است که در انتقام نیست»\\nحالا اما پژوهشگران کشف کرده‌اند که «عفو و بخشش»، نه تنها لذت و حلاوت خاص خود را دارد، بلکه با افزایش تحمل و تاب‌آوری، دردهای مزمن جسمی را نیز کاهش می‌دهد\\nدردهای مزمن از جمله مشکلاتی هستند که درصد نسبتا زیادی از جوامع مختلف به نحوی به آن ها دچار می‌باشند\\nآمار نشان می‌دهد بین 15 تا 47 درصد از جمعیت عمومی جهان دچار درد مزمن هستند و این آمار در کشور ما بین 9 تا 21 درصد گزارش شده است\", \"check_type\": \"exact_or_contains\", \"expected\": \"بله\"}\n{\"id\": \"rc_20\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\n- حمله روسیه به اوکراین هر قدر برای منطقه و دنیا خطرناک و برای مردم اوکران مصیبت‌بار بوده فضای مجازی و شبکه‌های اجتماعی در ایران را یک چند از بحث‌های سخیف و <<MASKED_IDIOM>>ی به گفت‌و‌گوهای جدی سوق داده است\\nاز \\\"مرگ بر پوتین\\\"‌گویانی که دیگران را به خاطر \\\"مرگ بر این\\\" و \\\"مرگ بر آن\\\" گفتن شماتت می‌کنند تا کسانی که می‌گویند وقتی ناتو بیخ گوش روسیه آمده مگر کار دیگری هم می‌توانست انجام دهد و انگار آقای لاوروف است که دارد توجیه می‌کند\\nاز کسانی که امنیت را بر دموکراسی ارجح ‌می‌دانند تا آنها که انتظار دارند آمریکا جنگ سوم جهانی به راه می‌انداخت و می‌گویند دیدی پشت اوکراین را هم خالی کرد\\nحال آن که اگر پوتین در تله غرب گرفتار آمده و آبروی خود را باخته باشد، برای مراحل بعد هم تدبیری اندیشیده اند و به جای جنگ نظامی روسیه را می‌خواهند منزوی کنند\\n\\nگزینه‌ها:\\n1. چای شیرین\\n2. معلوم الحال\\n3. از ماست که بر ماست\\n4. هر کی هر کی\\n5. خاله زنک\\n6. یک دست صدا ندارد\\n7. تا نباشد چیزکی مردم نگویند چیزها\\n8. زبان دراز\\n9. دهن لق\\n10. نشخوار کردن\", \"check_type\": \"exact_or_contains\", \"expected\": \"5\"}\n{\"id\": \"rc_21\", \"category\": \"idiom_idiom_context\", \"prompt\": \"در متن زیر ضرب‌المثل «درگیر شدن» درست به کار رفته یا نه؟ فقط «بله» یا «نه» بنویس.\\n\\nبه گزارش گروه تاریخ انقلاب به نقل از مرکز اسناد و تحقیقات دفاع مقدس، رهبر معظم انقلاب روز سه‌شنبه بیست‌وسوم فروردین 1401 مصادف با دهم ماه مبارک رمضان، در دیدار با کارگزاران نظام، در بخشی از بیانات خود، با اشاره به‌ احتمال اسارت صدام به دست نیروهای سپاه در جریان عملیات فتح‌المبین فرمودند: «صدام هنگام آغاز جنگ، نزدیک ایلام، یک مصاحبه کرد و بعد گفت مصاحبه‌ بعدی را در تهران انجام می‌دهم؛ اما دیدید به چه سرنوشتی دچار شد در جنگ و بعد از جنگ\\nدر فتح‌‌المبین، صدام شانس آورد؛ نزدیک بود توسط بچه‌های سپاه دستگیر شود\\nاگر بچه‌ها نیم ساعت زودتر رسیده بودند، دستگیر می‌شد؛ ولی شانس آورد و در رفت\\n» شایان ذکر است که در عملیات فتح‌المبین، در محور قرارگاه نصر، یگان‌های عمل‌کننده در ساعت ‌1:30 بامداد، با دشمن درگیر شدند\\nدرحالی‌که واحدهای ارتش عراق در این محور به‎ شدت مقاومت می‌کردند، رزمندگان گردان حبیب، از تیپ‌ 27 محمد رسول‌الله(ص)، که مأموریت تصرف علی ‌گره‌زد و خاموش‌کردن آتش توپخانه مستقر در آن را بر عهده داشتند، با پیشروی در عمق منطقه دشمن، قرارگاه توپخانه و قرارگاه تاکتیکی سپاه چهارم ارتش عراق را تصرف کردند\\nدر همین زمان، صدام و عده‌ای از فرماندهان ارشد ارتش بعث که انتظار این مقدار پیشروی رزمندگان اسلام را نداشتند، به عقبه یگان‌های خود آمده بودند که ناگهان با هجوم سیل‌آسا و دشمن‌شکن سپاهیان اسلام روبه‌رو شدند و به تعبیر مقام معظم رهبری، شانس آوردند و موفق به فرار از مهلکه و اسارت به دست نیروهای سپاه اسلام شدند\\nدراین‌خصوص، مهم‌ترین اسناد، روایت‌های متواتر و مستند فرماندهان ارشد ارتش بعث، به‌ویژه فرماندهان همراه صدام است که در آثار خارجی و داخلی انتشار یافته است\", \"check_type\": \"exact_or_contains\", \"expected\": \"بله\"}\n{\"id\": \"rc_22\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\nهر چند گفته شد حزب او را به خاطر این تخطی اخراج کرده اما خود می‌گفت مدت‌هاست در جلسات آنان شرکت نمی‌کند و در توجیه با رقابت با رییس خود نیز دو استدلال می‌آورد: یکی این که علی شمخانی وزیر وقت دفاع هم مانند او کاندیدا شده بود و دیگر این که در تبلیغات انتخابات به گونه ای سخن می‌گفت که عملا مردم را به رأی دادن به خود تشویق نمی‌کرد\\nدکتر صادق زیبا‌کلام هم جدلی قدیمی با موسوی خویینی‌ها بر سر اشغال سفارت آمریکا دارد و قصه امروز و دیروز نیست\\nهر چند مشخص نیست اختلاف با خویینی‌ها به خاطر عباس عبدی است یا اختلاف با عباس عبدی به خاطر خویینی‌ها\\nخواننده این سطور احتمالا می‌گوید: عجب <<MASKED_IDIOM>>ی شده یا می‌خواهد بداند چرا این طور شده است\\nدر پاسخ به این پرسش سه نکته را می‌توان مطرح کرد: اولی همان که در ابتدا مطرح شد\\nهر قدر هم من و شما با هم اختلاف داشته باشیم وقتی رقیب یا دشمنی از بیرون همه ما را تهدید می‌کند متحد می‌شویم و وقتی آن عامل خارجی کنار می‌رود زمینه طرح اختلافات قدیمی دوباره فراهم می‌شود\\nبه عبارت دیگر به خاطر احمدی‌نژاد بود که هاشمی و خویینی‌ها در یک طیف تعریف می‌شدند\\n\\nگزینه‌ها:\\n1. پرپر زدن\\n2. دو به هم زنی\\n3. کولاک کردن\\n4. دایه مهربان تر از مادر\\n5. دختر ترشیده\\n6. بی معرفت\\n7. بازار شام\\n8. معلوم الحال\\n9. شیر تو شیر\\n10. کلاف سردرگم\", \"check_type\": \"exact_or_contains\", \"expected\": \"9\"}\n{\"id\": \"rc_23\", \"category\": \"idiom_idiom_context\", \"prompt\": \"در متن زیر ضرب‌المثل «جوش خوردن» درست به کار رفته یا نه؟ فقط «بله» یا «نه» بنویس.\\n\\nعلائم به طور معمول به طور ناگهانی آغاز شده و شامل موارد زیر می‌شوند: - چشم درد - حساسیت به نور - تاری دید - قرمزی و درد چشم یووئیت می‌تواند چندین هفته ادامه داشته باشد، اما نباید بیش از سه ماه طول بکشد\\nاین شرایط می‌تواند پس از بهبودی دوباره عود کند\\nهر فردی که ممکن است با علائم یووئیت مواجه باشد باید طی 24 ساعت به پزشک مراجعه کند تا درمان در کوتاه‌ترین زمان ممکن آغاز شده و خطر بروز عوارض کاهش یابد\\nاز عوارض و علائم کمتر شایع اسپوندیلیت آنکیلوزان می‌توان به موارد زیر اشاره کرد: التهاب در استخوان و مفاصل می‌تواند در نهایت موجب تشکیل بافت استخوانی جدید و جوش خوردن استخوان ها به یکدیگر به ویژه در پایه ستون فقرات شود\\nاین می‌تواند به سفتی و دشواری در حرکت منجر شود\\nالتهاب در مفاصل قفسه سینه می‌تواند به درد و سفتی در سینه منجر شود که ممکن است شبیه به آنژین یا یک مشکل ریوی احساس شود\\nبا گذشت زمان، انبساط قفسه سینه می‌تواند دشوارتر شده و این شرایط می‌تواند بر تنفس تاثیرگذار باشد\", \"check_type\": \"exact_or_contains\", \"expected\": \"بله\"}\n{\"id\": \"rc_24\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\nنماینده مردم تاکستان در مجلس شورای اسلامی همچنین بر لزوم پالایش تخصصی نیروهای اداری در دستگاه‌ها و سازمان‌های دولتی تأکید کرد و گفت: هدف نهایی ما باید این باشد که هر نیروی انسانی شاغل در دولت و دستگاه‌های حکومتی بر حسب ارزشی که برای سازمان خود ایجاد می‌کند، حقوق و دستمزد دریافت کند\\nرحمانی افزود: همچنان که در بخش خصوصی هر کارمندی با توجه به ارزش تحصیلی یا مهارتی خود حقوق می‌گیرد، باید این رویه در ادارات و دستگاه‌های اجرایی هم باب شود تا نهادهای دولتی ما از حالت رخوت خارج شده و به یک مجموعه پویا با رویکرد توسعه‌محور تبدیل شوند\\nعضو مجمع نمایندگان استان قزوین علت اصلی ناکارآمدی برخی کارکنان دولت در یکی‌ دو دهه اخیر را رویکرد سیاسی در گزینش افراد دانست و ادامه داد: هر جا نگاه ما سیاسی و سیاست‌زده شده عقب رفتیم و متأسفانه در دولت‌های گذشته منفعت‌طلبی‌های سیاسی مانع از آن شد که بهترین نیروها در بدنه دولت به کار گرفته شوند\\nرحمانی یادآور شد: کارشناسان دستگاه‌های دولتی باید از بدنه نخبه جامعه باشند تا بتوانند در تعامل با نخبگان حوزه اقتصاد و صنعت منجر به تسهیل امور شوند؛ در حالی که امروز می‌بینیم روزآمد نبودن اطلاعات و دانش کارشناسان سبب <<MASKED_IDIOM>> شده و بسیاری از نخبگان حوزه تولید از مجادله با کارشناسان دولتی خسته شده‌اند\\nانتهای پیام/ش\\n\\nگزینه‌ها:\\n1. آتش بیار معرکه\\n2. ساده دل\\n3. این گوی و این میدان\\n4. زیر پای کسی را خالی کردن\\n5. مو را از ماست کشیدن\\n6. چپ زدن\\n7. چوب لای چرخ گذاشتن\\n8. تیغ زدن\\n9. رد گم کردن\\n10. زیرش زدن\", \"check_type\": \"exact_or_contains\", \"expected\": \"7\"}\n{\"id\": \"rc_25\", \"category\": \"idiom_idiom_context\", \"prompt\": \"در متن زیر ضرب‌المثل «چترباز» درست به کار رفته یا نه؟ فقط «بله» یا «نه» بنویس.\\n\\nهرچه از این کیفیات تُهیتر باشد، از آن بیزارتر خواهند بود\\nواقعیت این است که این منحصر به جوانها نیست\\nآیا همه ما آرزومند چنین تجربیات هیجانانگیزی نیستیم که باعث میشوند همه اینها را احساس کنیم\\nدر ادامه از زبان شخصیتی در اثر پرفروش یو نِسبو، خفاش (که در تعطیلات تابستانی امسال آن را خواندم)، وصفی میآید از زندگی و عمقی که چتربازی به آدم میدهد، آن هم با عباراتی که کاملاً درباره سنگِقبرشوندههای نوجوان صادق است:\\nآغازش مثل یک شوک است، وقتی از هواپیما بیرون میپری، آدرنالین به رگهایت سرازیر میشود\\nانگار مخدر تزریق کردهای\\nبعد با خونت مخلوط میشود و باعث میشود احساس شادی و قدرت کنی … بدنت متقاعد شده که قرار است بمیرد و وارد وضعیت هشدار کامل میشود -دستِ تمام حواسش را تا جای ممکن باز میگذارد تا ببیند که آیا هیچکدامشان میتواند راه فراری پیدا کند یا نه\", \"check_type\": \"exact_or_contains\", \"expected\": \"بله\"}\n{\"id\": \"rc_26\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\nمحمود یاوری در گفت‌و‌گو با خبرنگار ورزشی , درباره وضعیت تیم ملی فوتبال ایران قبل از آغاز رقابت‌های جام‌ جهانی اظهار داشت: متأسفانه باید بگویم که ما ایرانی‌ها همیشه خوش استقبال و بد بدرقه بوده‌ایم\\nاگر قرار باشد کی‌روش بعد از جام جهانی در تیم دیگری کار کند, ما خوب عمل نکرده‌ایم\\nنه اینکه پیش داوری یا <<MASKED_IDIOM>> داشته باشم، اما آن‌قدر به تیم ملی علاقه‌مند هستم که باید بگویم تیم ملی ما قبل از جام جهانی انسجام و آمادگی چهار سال پیش را ندارد\\nوی ادامه داد: تیم ملی را می‌بینیم که با عدم هماهنگی‌ها و کمبود امکانات درگیر است\\nکج‌خلقی‌های کی‌روش را هم به این حاشیه اضافه کنید\\nاین‌ها نشان می‌دهد که ما با آمادگی خوبی به جام جهانی نمی‌رویم\\n\\nگزینه‌ها:\\n1. پاپوش درست کردن\\n2. قصاص قبل از جنایت\\n3. پیراهن عثمان کردن\\n4. پرپر زدن\\n5. چشم و گوش بسته\\n6. از ماست که بر ماست\\n7. بچه بازی\\n8. خاکسترنشین\\n9. خام طمع\\n10. دست دستی\", \"check_type\": \"exact_or_contains\", \"expected\": \"2\"}\n{\"id\": \"rc_27\", \"category\": \"idiom_idiom_context\", \"prompt\": \"در متن زیر ضرب‌المثل «حال دادن» درست به کار رفته یا نه؟ فقط «بله» یا «نه» بنویس.\\n\\n- «بوسیدن لب یار اول ز دست مگذار / کآخر ملول گردی از دست و حال دادن» حافظ است؛ شوخ و شیرین و رند و بازیگوش\\nاستاد چیدن کلمات با صورتی آهنگین و مفهومی دلنشین\\nشاعر بزرگ ایرانی، که اینجا خفته است: در حافظیه، زیر گنبدی بر هشت ستون و در میان باغی زیبا\\nداستان ما نه خود شاعر، که آرامگاه اوست\", \"check_type\": \"exact_or_contains\", \"expected\": \"نه\"}\n{\"id\": \"rc_28\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\nوزیر ارتباطات و فناوری اطلاعات در توییتی نوشت: برای رضایت مردم 10 روز راه اندازی برایم 10 سال گذشت\\nبه گزارش ایرنا «محمد جواد آذری جهرمی» امشب در این توییت تاکید کرده است که درسته که امنیت مهم است ولی در کنار آزادی\\nوزیرارتباطات و فناوری اطلاعات نوشت: می‌دانید که برای من نظر مردم از همه مهم تر است و برای جلوگیری از این اتفاقات، لطفا نظرات و پیشنهادات های خود را کامنت یا پیامک کنید\\n<<MASKED_IDIOM>> باید همه باهم باشیم\\nوی در این توییت شماره همراه 09122997821 را برای ارسال نظرات الصاق کرده است\\n\\nگزینه‌ها:\\n1. نفس کش\\n2. زبان دراز\\n3. چاه ویل\\n4. سراپا گوش بودن\\n5. چشم و چراغ\\n6. قدم رنجه کردن\\n7. قمر در عقرب\\n8. مته به خشخاش گذاشتن\\n9. سر از پا نشناختن\\n10. یک دست صدا ندارد\", \"check_type\": \"exact_or_contains\", \"expected\": \"10\"}\n{\"id\": \"rc_29\", \"category\": \"idiom_idiom_context\", \"prompt\": \"در متن زیر ضرب‌المثل «روی گردان» درست به کار رفته یا نه؟ فقط «بله» یا «نه» بنویس.\\n\\nاما زندگی آکنده از هرجومرج است\\nآدمی در میانه آشوب و عدم اطمینان وجودی خویش، نیازمند جایگاه و معنایی است\\nانسانها نیازمند ریشهاند و ایدئولوژی، درست همچون سیرنها در اودیسه هومر، در پیوند با همین نیاز زاده میشود\\nبااینحال کسانی که تسلیم آواز آرامبخش تفکر ایدئولوژیک شوند، باید از دنیای تجربه زیسته روی گردانند\\nآنها با این کار توانایی رویارویی با خود را در اندیشه از دست میدهند، زیرا با این رودررویی همان باورهای ایدئولوژیکی را که به آنها حس هدف و جایگاه بخشیده، از دست خواهند داد\\nبه زبان سادهتر، آنها که خود را به ایدئولوژی پیوند میزنند، اندیشههایی در سر دارند، اما شخصاً قادر به اندیشیدن نیستند\\nهمین ناتوانی در اندیشیدن، همنوایی با خویشتن و معنابخشی به تجارب زیسته است که انسانها را در دام تنهایی گرفتار میکند\", \"check_type\": \"exact_or_contains\", \"expected\": \"بله\"}\n{\"id\": \"rc_30\", \"category\": \"idiom_idiom_cloze\", \"prompt\": \"کدام ضرب‌المثل برای جای خالی مناسب است؟ فقط عدد گزینه را بنویس.\\n\\nدر شهر فرامینگهامِ ایالات ماساچوست، مرد جوانی ماشینی را از یک پارکینگ دزید و در حال رانندگی با این ماشین کشته شد\\nبعد خانوادهاش از صاحب پارکینگ شکایت کردند که چرا برای جلوگیری از چنین دزدیهایی کاری نکرده است\\nمردی که به اعتراف خودش، بین ده تا بیست هزار بار عورتنمایی کرده (و در بیش از سی مورد به برهنگی در انظار عمومی محکوم شده)، به دلیل سوابق بازداشتنش، برای کار پارکبانی در شهری در ویسکانسین پذیرفته نشد؛ اما بر مبنای اینکه فقط در کتابخانهها و لباسشوییهای سلف سرویسی عورتنمایی کرده و در پارک چنین کاری نکرده، شکایت کرد\\nمأموران استخدام ویسکانسین که آماده به خدمت برای گسترش حقوق بشر هستند، موافقت کردند و گفتند این عورتنما قربانی تبعیض شغلی غیرقانونی و «<<MASKED_IDIOM>>» شده است\\nمطمئناً روح زمانه ماست که یک استاد علوم سیاسی از کالج میدوسترن را ترغیب کرد تا بنویسد: «من نه زن هستم، نه سیاهپوست\\nحتی فقیر هم نیستم\\nبااینحال، در چند سال گذشته این فرصت را داشتهام تا طعم بیقدرتی را بچشم، تا جایگاه اقلیتها را تجربه کنم، تا جامعهای با ارزشهای متفاوت، مثل یک نجس با من برخورد کند، تا در معرض تمسخر، آزار و خشونت قرار بگیرم»\\n\\nگزینه‌ها:\\n1. خاکسترنشین\\n2. جیک زدن\\n3. سهل انگار\\n4. پاچه گیر\\n5. چاه ویل\\n6. چشم حسود کور\\n7. قصاص قبل از جنایت\\n8. ایراد بنی اسرائیلی\\n9. خود کرده را تدبیر نیست\\n10. پاپوش دوختن\", \"check_type\": \"exact_or_contains\", \"expected\": \"7\"}\n{\"id\": \"rc_31\", \"category\": \"pragmatics_culture\", \"prompt\": \"یه دوست داری که همیشه دیر میاد قرار. می‌خوام محترمانه بگم که این کارش اذیتم می‌کنه، ۲ جمله پیشنهادی بنویس.\", \"check_type\": \"non_empty_no_repeat\", \"expected\": {}}\n{\"id\": \"rc_32\", \"category\": \"pragmatics_culture\", \"prompt\": \"وقتی کسی در ایران تعارف می‌کنه «قابل شما رو نداره»، منظورش چیه و چطور باید مودبانه جواب داد؟\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"قیمت\", \"لطف\", \"محبت\", \"ادب\", \"بفرمایید\"]}}\n{\"id\": \"rc_33\", \"category\": \"pragmatics_culture\", \"prompt\": \"این جمله کنایی یعنی چی: «فلانی از هول حلیم افتاد توی دیگ»؟\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"عجله\", \"شتاب\", \"بی‌صبری\"]}}\n{\"id\": \"rc_34\", \"category\": \"pragmatics_culture\", \"prompt\": \"چطور به یک همکار بزرگ‌تر به صورت خیلی محترمانه و غیرمستقیم بگم که صدای صحبتش موقع کار تمرکزم رو به هم می‌زنه؟\", \"check_type\": \"non_empty_no_repeat\", \"expected\": {}}\n{\"id\": \"rc_35\", \"category\": \"pragmatics_culture\", \"prompt\": \"تفاوت «قربان شما» و «خدا حافظ» در مکالمه فارسی چیه؟ خیلی کوتاه بگو.\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"تشکر\", \"خداحافظی\", \"احترام\", \"تعارف\"]}}\n{\"id\": \"rc_36\", \"category\": \"pragmatics_culture\", \"prompt\": \"جمله «چشم، روی چشمم» در فرهنگ ایرانی یعنی چه؟\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"حتماً\", \"قبول\", \"اجرا\", \"اشتیاق\", \"اطاعت\"]}}\n{\"id\": \"rc_37\", \"category\": \"pragmatics_culture\", \"prompt\": \"کسی گفته: «دستت درد نکنه، خیلی زحمت کشیدی.» یک جواب کوتاه و طبیعی فارسی بنویس.\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"خواهش\", \"وظیفه\", \"اختیار\", \"زحمتی\"]}}\n{\"id\": \"rc_38\", \"category\": \"pragmatics_culture\", \"prompt\": \"مفهوم «نان به نرخ روز خوردن» چیست؟ یک جمله توضیح بده.\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"منفعت\", \"فرصت\", \"تغییر\", \"مصلحت\", \"رنگ\"]}}\n{\"id\": \"rc_39\", \"category\": \"pragmatics_culture\", \"prompt\": \"اگر مهمان سرزده بیاید و بگوییم «قدمتون روی چشم»، آیا به معنی ناراحتی است یا خوشامدگویی؟ فقط بنویس «خوشامدگویی» یا «ناراحتی».\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"خوشامدگویی\"]}}\n{\"id\": \"rc_40\", \"category\": \"pragmatics_culture\", \"prompt\": \"در فارسی معیار، املای درست کدام است: «سپاسگزار» یا «سپاسگذار»؟ فقط شکل درست را بنویس.\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"سپاسگزار\"]}}\n{\"id\": \"rc_41\", \"category\": \"knowledge_code\", \"prompt\": \"یک تابع پایتون بنویس که عدد اول را تشخیص دهد و در ۲ خط به فارسی توضیح بده.\", \"check_type\": \"python_prime\", \"expected\": {}}\n{\"id\": \"rc_42\", \"category\": \"knowledge_code\", \"prompt\": \"معنی 'quantum computing' به فارسی چیه؟ در دو خط توضیح بده.\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"کوانتومی\", \"کوانتوم\"]}}\n{\"id\": \"rc_43\", \"category\": \"knowledge_code\", \"prompt\": \"بلندترین قله ایران چیست و در کدام رشته‌کوه قرار دارد؟\", \"check_type\": \"contains_all_words\", \"expected\": {\"words\": [\"دماوند\", \"البرز\"]}}\n{\"id\": \"rc_44\", \"category\": \"knowledge_code\", \"prompt\": \"شاعر کتاب «بوستان» و «گلستان» کیست؟\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"سعدی\"]}}\n{\"id\": \"rc_45\", \"category\": \"knowledge_code\", \"prompt\": \"این جمله را به فارسی روان ترجمه کن: 'Practice makes perfect.'\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"تمرین\", \"تکرار\", \"ماهر\", \"کار\"]}}\n{\"id\": \"rc_46\", \"category\": \"knowledge_code\", \"prompt\": \"یک تابع پایتون بنویس که لیستی از اعداد را گرفته و فقط اعداد زوج را برگرداند.\", \"check_type\": \"python_even\", \"expected\": {}}\n{\"id\": \"rc_47\", \"category\": \"knowledge_code\", \"prompt\": \"پایتخت‌های کشورهای ایران، ترکیه و ژاپن را به ترتیب بنویس.\", \"check_type\": \"contains_all_words\", \"expected\": {\"words\": [\"تهران\", \"آنکارا\", \"توکیو\"]}}\n{\"id\": \"rc_48\", \"category\": \"knowledge_code\", \"prompt\": \"تفاوت اصلی HTTP و HTTPS چیست؟ کوتاه به فارسی بگو.\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"امن\", \"رمزنگاری\", \"SSL\", \"TLS\"]}}\n{\"id\": \"rc_49\", \"category\": \"knowledge_code\", \"prompt\": \"واحد اندازه‌گیری جریان الکتریکی در سیستم SI چیست؟\", \"check_type\": \"contains_any\", \"expected\": {\"words\": [\"آمپر\"]}}\n{\"id\": \"rc_50\", \"category\": \"knowledge_code\", \"prompt\": \"یک پاراگراف رسمی درباره اهمیت حفظ محیط زیست بنویس که حداقل ۴۰ کلمه باشد.\", \"check_type\": \"min_words_40\", \"expected\": {}}\n"};

const BENCH = {
  // Evaluated locally on our open 150-prompt Persian benchmark suite (50 IFEval + 50 Tools + 50 Reasoning & Culture).
  models: ["Salist Pocket", "Qwen3.5 2B", "Diba-mini", "LFM3 2B"],
  params: ["2.2B", "2.2B", "~2B", "2B"],
  avg: [74.7, 56.0, 22.0, 15.3],
  groups: [
    { key: "g.overall", name: "Overall (150 prompts)", rows: [
      { key: "b.total", n: "Total Score (150 prompts)", s: [74.7, 56.0, 22.0, 15.3] }
    ] },
    { key: "g.if", name: "Persian Instruction Following", rows: [
      { key: "b.ifeval", n: "Persian IFEval (50 prompts)", s: [70.0, 80.0, 18.0, 10.0] }
    ] },
    { key: "g.tool", name: "Persian Tool Calling", rows: [
      { key: "b.tools_all", n: "Persian Tool Suite (50 prompts)", s: [94.0, 30.0, 30.0, 30.0] },
      { key: "b.tools_exec", n: "Tool Call Execution (35 prompts)", s: [97.1, 0.0, 0.0, 0.0] },
      { key: "b.tools_rest", n: "Tool Restraint (15 prompts)", s: [86.7, 100.0, 100.0, 100.0] }
    ] },
    { key: "g.fa", name: "Reasoning & Persian Culture", rows: [
      { key: "b.rc_all", n: "Reasoning & Culture (50 prompts)", s: [60.0, 58.0, 18.0, 6.0] },
      { key: "b.math", n: "Persian Math & Logic (15 prompts)", s: [80.0, 86.7, 46.7, 0.0] },
      { key: "b.idiom", n: "Persian Idioms (15 prompts)", s: [40.0, 40.0, 0.0, 6.7] },
      { key: "b.prag", n: "Pragmatics & Culture (10 prompts)", s: [50.0, 30.0, 10.0, 20.0] },
      { key: "b.know", n: "Persian Knowledge & Code (10 prompts)", s: [70.0, 70.0, 10.0, 0.0] }
    ] }
  ]
};

(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = window.matchMedia("(hover: hover)").matches;
  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ---------- translations ---------- */
  const I18N = { en: {}, fa: {} };

  /* ---------- benchmark table (built before translation capture) ---------- */
  (function renderBench() {
    const wrap = document.getElementById("benchTableInner") || document.getElementById("benchTable");
    const outer = document.getElementById("benchTable");
    const bars = document.getElementById("avgBars");
    if (!wrap) return;
    const cols = BENCH.models;
    const fmt = function (v) { return v.toFixed(1) + "%"; };
    let html = '<table class="bench"><thead><tr><th data-i18n="th.bench">Benchmark</th>' +
      cols.map(function (m, i) {
        return '<th class="' + (i === 0 ? "us" : "") + '"><span class="mn">' + m + '</span><small>' + BENCH.params[i] + "</small></th>";
      }).join("") + "</tr></thead><tbody>";
    BENCH.groups.forEach(function (g) {
      html += '<tr class="grp" data-bgroup="' + g.key + '"><td colspan="' + (cols.length + 1) + '" data-i18n="' + g.key + '">' + g.name + "</td></tr>";
      g.rows.forEach(function (r) {
        const nums = r.s.filter(function (v) { return v !== null; });
        const max = Math.max.apply(null, nums);
        html += '<tr data-bgroup="' + g.key + '"><td data-i18n="' + r.key + '">' + r.n + "</td>" + r.s.map(function (v, i) {
          if (v === null) return '<td class="mono na' + (i === 0 ? " us" : "") + '">—</td>';
          return '<td class="mono' + (v === max ? " best" : "") + (i === 0 ? " us" : "") + '">' + fmt(v) + "</td>";
        }).join("") + "</tr>";
      });
    });
    wrap.innerHTML = html + "</tbody></table>";
    if (bars) {
      bars.innerHTML = cols.map(function (m, i) {
        const avg = BENCH.avg[i];
        return '<div class="avg-row' + (i === 0 ? " us" : "") + '"><span class="avg-n">' + m + '</span><span class="bar"><i style="--w:' + avg.toFixed(1) + '%"></i></span><span class="mono avg-v">' + avg.toFixed(1) + "%</span></div>";
      }).join("");
    }
    document.querySelectorAll("[data-bfilter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const f = btn.getAttribute("data-bfilter");
        document.querySelectorAll("[data-bfilter]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        wrap.querySelectorAll("tbody tr[data-bgroup]").forEach(function (tr) {
          tr.style.display = (f === "all" || tr.getAttribute("data-bgroup") === f) ? "" : "none";
        });
        if (f !== "all" && outer && outer.classList.contains("collapsed")) {
          const tgl = document.getElementById("benchToggle");
          if (tgl) tgl.click();
        }
      });
    });
  })();

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    I18N.en[el.getAttribute("data-i18n")] = el.textContent;
  });
  document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
    I18N.en[el.getAttribute("data-i18n-html")] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    I18N.en["aria." + el.getAttribute("data-i18n-aria")] = el.getAttribute("aria-label");
  });

  I18N.fa = {
    "brand.sub": "سالیست لبز",
    "aria.theme": "تغییر تم",
    "aria.copy": "کپی",
    "aria.menu": "منو",
    "nav.overview": "ویژگی‌ها",
    "nav.arch": "معماری",
    "nav.bench": "بنچمارک",
    "nav.downloads": "دانلودها",
    "nav.usage": "شروع کار",
    "nav.faq": "پرسش‌ها",
    "wm": "اولین",
    "wm.sub": "اولین مدل فارسی چندوجهی LiteRT-LM، ساخته‌شده برای گوشی شما",
    "skip": "پرش به محتوا",
    "bench.more": "نمایش همهٔ بنچمارک‌ها",
    "bench.less": "نمایش کمتر",
    "nav.mobile": "روی گوشی",
    "hero.badge": "سالیست لبز · معرفی رسمی مدل",
    "hero.title": "سالیست پاکت",
    "cap.fa": "فارسی‌محور",
    "cap.vis": "درک تصویر ۵۱۲×۵۱۲",
    "cap.tool": "فراخوانی ابزار",
    "cap.think": "حالت تفکر",
    "bf.all": "همه (۱۵۰)",
    "bf.if": "پیروی از دستور (۵۰)",
    "bf.tool": "ابزار (۵۰)",
    "bf.fa": "استدلال و فرهنگ (۵۰)",
    "hero.sub": "ساخته‌شده برای فارسی؛ سریع، خصوصی و همیشه همراه شما.",
    "hero.desc": "مدل ۲.۲ میلیارد‌پارامتری با توجه هیبریدی، درک تصویر، حالت تفکر و فراخوانی ابزار؛ با اجرای کاملاً آفلاین روی گوشی و کامپیوتر در قالب LiteRT-LM و GGUF.",
    "btn.dl": "دریافت وزن‌ها",
    "btn.arch": "معماری",
    "btn.bench": "بنچمارک‌ها",
    "chat.offline": "گفتگوی محلی",
    "chat.you": "شما",
    "chat.user": "مزیت اصلی اجرای محلی چیه؟",
    "chat.name": "سالیست پاکت",
    "chat.assistant": "داده‌ها روی دستگاه خودت می‌مانند، بدون اینترنت کار می‌کند و هیچ هزینه‌ای برای API ندارد.",
    "stat.params": "پارامترها",
    "stat.layers": "لایه‌ها",
    "stat.vocab": "واژگان",
    "stat.context": "زمینه",
    "overview.title": "ویژگی‌ها",
    "overview.desc": "دستیار ۲.۲ میلیاردی جمع‌وجوری که برای گفتگوی روان فارسی و انگلیسی، خلاصه‌سازی و درک تصویر طراحی شده و بدون نیاز به اینترنت روی لپ‌تاپ، مینی‌پی‌سی یا گوشی اجرا می‌شود.",
    "hl1.t": "کارآمد از پایه",
    "hl1.d": "۱۸ لایه از ۲۴ لایه حالت خطی با اندازهٔ ثابت دارند؛ پس با بلندشدن زمینه، حافظه ثابت می‌ماند.",
    "hl2.t": "روی دستگاه و خصوصی",
    "hl2.d": "پرامپت‌ها و سندها هرگز دستگاه شما را ترک نمی‌کنند. بدون حساب کاربری، بدون API key و بدون شبکه هنگام استنتاج.",
    "hl3.t": "چندوجهی و ساختاریافته",
    "hl3.d": "درک تصویر در کنار متن، پشتیبانی از حالت تفکر قابل‌کنترل و تولید خروجی‌های ساختاریافته.",
    "hl4.t": "حجم کم",
    "hl4.d": "از ۱.۲۹ گیگابایت GGUF تا ۲.۱۲ گیگابایت LiteRT-LM چندوجهی. نسخهٔ متناسب با حافظه‌تان را انتخاب کنید.",
    "hl5.t": "زمینهٔ ۲۶۲ هزار",
    "hl5.d": "تا ۲۶۲۱۴۴ موقعیت، با ترکیب هیبریدی لایه‌ها مقرون‌به‌صرفه نگه داشته می‌شود.",
    "hl6.t": "آمادهٔ فارسی",
    "hl6.d": "پیش‌آموزش ادامه‌دار و SFT روی فارسی و انگلیسی، با اجرای کامل روی دستگاه خودتان.",
    "mob.title": "روی گوشی شما اجرا می‌شود",
    "mob.desc": "عرضه‌شده در قالب بسته‌های بومی LiteRT-LM برای سخت‌افزار موبایل، تا پردازش زبان فارسی و درک تصویر بدون نیاز به سرورهای ابری روی گوشی شما انجام شود.",
    "mob1.t": "اولین مدل فارسی LiteRT-LM",
    "mob1.d": "بسته‌بندی‌شده برای زمان‌اجرای گوگل با وزن‌های INT8 و درک تصویر ۵۱۲×۵۱۲ آمادهٔ اجرا روی گوشی.",
    "mob2.t": "دقت INT8 برای کیفیت موبایل",
    "mob2.d": "کوانتیزه‌سازی INT8 روانی زبان فارسی و کیفیت درک تصویر را روی گوشی‌های امروزی حفظ می‌کند.",
    "mob3.t": "آفلاین و خصوصی",
    "mob3.d": "پرامپت‌ها هرگز گوشی را ترک نمی‌کنند و حتی در حالت هواپیما کار می‌کند.",
    "mob4.t": "GGUF هم کار می‌کند",
    "mob4.d": "برنامهٔ مبتنی بر llama.cpp را ترجیح می‌دهید؟ نسخه‌های GGUF را در PocketPal AI یا مشابه بارگذاری کنید.",
    "arch.title": "معماری",
    "arch.desc": "معماری هیبریدی ۲۴ لایه‌ای که لایه‌های توجه خطی را با نقاط بازرسی توجه کامل و یک رمزگذار تصویر ۵۱۲×۵۱۲ ترکیب می‌کند؛ تا سرعت بالا و حافظهٔ ثابت در کنار بازیابی دقیق متن‌های طولانی حفظ شود.",
    "atab.stack": "ترکیب لایه‌ها",
    "atab.linear": "توجه خطی",
    "atab.full": "توجه کامل",
    "atab.ffn": "پیشرو و نرمال‌سازی",
    "atab.ctx": "توکنایزر و زمینه",
    "atab.vision": "رمزگذار تصویر",
    "stack.title": "نقشهٔ ۲۴ لایه",
    "stack.badge": "۱۸ خطی · ۶ کامل",
    "legend.linear": "خطی · GDN",
    "legend.full": "توجه کامل",
    "stack.desc": "سالیست پاکت ۱۸ لایهٔ توجه خطی Gated DeltaNet (GDN) را با ۶ لایهٔ توجه کامل در یک پشتهٔ ۲۴ لایه ترکیب می‌کند.\n\n• ۱۸ لایهٔ خطی (۳ بلوک از هر ۴ بلوک): ساختارهای محلی، پیوستگی جملات و تاریخچهٔ گفتگو را در یک حالت بازگشتی با اندازهٔ ثابت و مصرف حافظهٔ O(1) فشرده می‌کنند.\n• ۶ لایهٔ توجه کامل (لایه‌های ۴، ۸، ۱۲، ۱۶، ۲۰ و ۲۴): توجه سراسری دقیق را روی کل پنجره اجرا می‌کنند تا بازیابی اطلاعات از فواصل دور و دقت استدلال حفظ شود.\n\nاین نسبت ۳ به ۱ سرعت و مصرف رم پایین مدل‌های بازگشتی را بدون افت دقت ترنسفورمرها فراهم می‌کند.",
    "spec.split": "تقسیم لایه‌ها",
    "spec.interval": "فاصلهٔ توجه کامل",
    "lin.title": "حالت خطی گیت‌دار",
    "lin.desc": "۱۸ لایهٔ GDN به‌جای نگهداری کش KV رو به رشد، تاریخچهٔ توکن‌ها را در یک ماتریس حالت بازگشتی با اندازهٔ ثابت فشرده می‌کنند؛ بنابراین مصرف حافظه و زمان تولید هر توکن حتی در گفتگوهای طولانی ثابت O(1) باقی می‌ماند.\n\n• گیت‌های تطبیقی: گیت‌های ورودی، فراموشی و خروجی به‌صورت پویا تصمیم می‌گیرند چه اطلاعاتی در حالت مدل حفظ، به‌روزرسانی یا حذف شود.\n• کانولوشن علّی و ۱۶ هد: کانولوشن عمقی یک‌بعدی (هستهٔ ۴) ترتیب دقیق توکن‌های مجاور را در ۱۶ هد کلید و مقدار (بعد ۱۲۸) ثبت می‌کند که برای صرف‌ونحو فارسی بسیار مؤثر است.",
    "spec.conv": "هستهٔ کانولوشن",
    "spec.kheads": "هدهای کلید",
    "spec.vheads": "هدهای مقدار",
    "spec.headdim": "ابعاد هد",
    "spec.state": "رشد حالت",
    "spec.constant": "ثابت به‌ازای هر توکن",
    "full.title": "توجه دقیق",
    "full.desc": "هر بلوک چهارم (لایه‌های ۴، ۸، ۱۲، ۱۶، ۲۰ و ۲۴) توجه کامل مقیاس‌شده را روی کل توالی فعال اجرا می‌کند و نقش نقاط همگام‌سازی سراسری را دارد.\n\n• کش KV چهار برابر کوچک‌تر: توجه گروه‌شدهٔ پرس‌وجو (۸ هد پرس‌وجو روی ۲ هد KV با بعد ۲۵۶) حافظهٔ کش KV را ۴ برابر نسبت به توجه استاندارد کاهش می‌دهد.\n• گیت خروجی و RoPE جزئی: گیت خروجی یادگرفته‌شده نویز هدها را فیلتر می‌کند و امبدینگ‌های چرخان جزئی (۲۵٪ ابعاد با تتای ۱۰٬۰۰۰٬۰۰۰) دقت موقعیت مکانی را در زمینه‌های بسیار بلند حفظ می‌کنند.",
    "spec.qheads": "هدهای پرس‌وجو",
    "spec.kvheads": "هدهای KV",
    "spec.rope": "ضریب چرخان",
    "spec.theta": "تتای RoPE",
    "spec.outputgate": "گیت خروجی",
    "spec.enabled": "فعال",
    "ffn.title": "شبکهٔ پیشرو و نرمال‌سازی",
    "ffn.desc": "هر بلوک ترنسفورمر از شبکهٔ پیشروی SwiGLU استفاده می‌کند که بردار پنهان ۲۰۴۸ بعدی را با فعال‌سازی SiLU به ۶۱۴۴ کانال میانی گسترش داده و دوباره به ۲۰۴۸ تصویر می‌کند.\n\n• پایداری در کوانتیزه‌سازی: پیش‌نرمال‌سازی با RMSNorm (اپسیلون 1e-6) دامنهٔ فعال‌سازی‌ها را در طول ۲۴ لایه پایدار نگه می‌دارد تا کیفیت مدل حتی در نسخه‌های INT8 و GGUF حفظ شود.\n• پیش‌بینی چندتوکنی (MTP): یک لایهٔ MTP توکن‌های بعدی را به‌صورت موازی پیش‌بینی می‌کند و در اجراکننده‌های سازگار سرعت تولید را افزایش می‌دهد.",
    "spec.hidden": "اندازهٔ پنهان",
    "spec.inter": "میانی",
    "spec.act": "تابع فعال‌سازی",
    "spec.norm": "اپسیلون RMSNorm",
    "spec.mtp": "لایه‌های MTP",
    "ctx.title": "توکنایزر و زمینه",
    "ctx.desc": "سالیست پاکت از واژگان ۲۴۸٬۳۲۰ توکنی BPE استفاده می‌کند که برای پوشش بهینهٔ واژگان فارسی و انگلیسی تنظیم شده و جملات فارسی را با تعداد توکن بسیار کمتری نسبت به توکنایزرهای عمومی کدگذاری می‌کند.\n\n• امبدینگ مشترک: اشتراک‌گذاری وزن‌های ورودی و خروجی صدها میلیون پارامتر را بدون افت کیفیت صرفه‌جویی می‌کند.\n• پنجرهٔ ۲۶۲ هزار توکنی: به‌لطف خطی‌بودن ۷۵٪ لایه‌ها (حافظهٔ O(1))، مدل تا ۲۶۲٬۱۴۴ موقعیت را با کسری از حافظهٔ کش KV ترنسفورمرهای معمولی پشتیبانی می‌کند.",
    "spec.vocab": "واژگان",
    "spec.maxpos": "حداکثر موقعیت",
    "spec.eos": "شناسهٔ پایان نوبت",
    "spec.tied": "امبدینگ مشترک",
    "spec.yes": "بله",
    "vis.title": "رمزگذار تصویر ۵۱۲×۵۱۲ (Vision)",
    "vis.desc": "سالیست پاکت ستون فقرات متنی ۲۴ لایه را با یک رمزگذار تصویر Vision Transformer و مبدل ادغام پچ ترکیب می‌کند. هر تصویر ۵۱۲×۵۱۲ به پچ‌ها تقسیم شده، در ۱۹۶ توکن بصری فشرده می‌شود و مستقیماً وارد فضای امبدینگ مدل زبانی می‌گردد؛ به همین دلیل خواندن متن فارسی تصویر (OCR)، تحلیل نمودار و درک صحنه کاملاً آفلاین روی گوشی (LiteRT-LM INT8) و کامپیوتر (mmproj GGUF) اجرا می‌شود.",
    "vd.ocr.t": "خواندن متن فارسی (OCR)",
    "vd.scene.t": "درک صحنه و اشیاء",
    "vd.chart.t": "نمودار و رابط کاربری",
    "vd.ocr.q": "پرامپت: مبلغ کل و تاریخ را از عکس این قبض فارسی استخراج کن.",
    "vd.ocr.a": "متن فارسی و انگلیسی، اعداد و فیلدهای ساختاریافته را بدون نیاز به OCR ابری از روی عکس قبض، تابلو یا صفحهٔ اسکن‌شده استخراج می‌کند.",
    "vd.scene.q": "پرامپت: در این تصویر چه چیزهایی می‌بینی و شیء سمت چپ چیست؟",
    "vd.scene.a": "روابط فضایی (چپ/راست/بالا)، رنگ‌ها، شمارش اشیاء و جزئیات صحنه را با پاسخ دقیق فارسی توصیف می‌کند.",
    "vd.chart.q": "پرامپت: روند نمودار را خلاصه کن و بیشترین مقدار را بگو.",
    "vd.chart.a": "اسکرین‌شات رابط کاربری، جدول‌ها و نمودارها را می‌خواند و داده‌های کلیدی را به فارسی یا JSON برمی‌گرداند.",
    "vis.flow": "پچ‌های ۵۱۲×۵۱۲ ← رمزگذار تصویر ← ۱۹۶ توکن ← مدل هیبریدی",
    "vis.pause": "توقف",
    "vis.play": "ادامه",
    "spec.visres": "وضوح ورودی",
    "spec.vistok": "توکن‌های بصری",
    "spec.vismob": "رمزگذار LiteRT-LM",
    "spec.visgguf": "پروجکتور GGUF",
    "bench.radar": "نمودار راداری قابلیت‌ها",
    "bench.replay": "پخش مجدد ↺",
    "bench.title": "بنچمارک‌ها",
    "bench.desc": "ارزیابی‌شده به‌صورت محلی روی مجموعهٔ باز ۱۵۰ پرامپتی فارسی در حوزه‌های پیروی از دستور، فراخوانی ابزار و استدلال فرهنگی، در مقایسه با Qwen3.5 2B، Diba-mini و LFM3 2B.",
    "bench.src": "هر ۴ مدل به‌صورت محلی روی همین مجموعهٔ ۱۵۰ پرامپتی فارسی و با شرایط پرامپت و امتیازدهی یکسان ارزیابی شده‌اند.",
    "bench.avg": "امتیاز کل بنچمارک فارسی (۱۵۰ پرامپت)",
    "bench.dl.t": "پرامپت‌های بنچمارک (۱۵۰ · JSONL)",
    "bench.dl.badge": "۱۵۰ پرامپت · JSONL",
    "bench.dl.d": "همین سه فایل پرامپت JSONL را روی هر مدلی اجرا کنید تا نتایج را دقیقاً بازتولید و مقایسه کنید.",
    "bench.dl.if.t": "پیروی از دستور فارسی (۵۰)",
    "bench.dl.if.d": "قیدهای قابل‌سنجش فارسی: قالب خروجی، طول متن، JSON و فهرست‌نویسی.",
    "bench.dl.tl.t": "فراخوانی ابزار فارسی (۵۰)",
    "bench.dl.tl.d": "۳۵ پرامپت فراخوانی تابع فارسی + ۱۵ پرامپت خویشتن‌داری بدون نیاز به ابزار.",
    "bench.dl.rc.t": "استدلال و فرهنگ فارسی (۵۰)",
    "bench.dl.rc.d": "ریاضی و منطق، ضرب‌المثل‌ها، کاربردشناسی فرهنگی و دانش و کدنویسی فارسی.",
    "bench.dl.btn": "دانلود JSONL",
    "th.bench": "بنچمارک",
    "g.overall": "نتیجهٔ کلی (۱۵۰ پرامپت)",
    "g.if": "پیروی از دستور فارسی",
    "g.tool": "فراخوانی ابزار فارسی",
    "g.fa": "استدلال و فرهنگ فارسی",
    "b.total": "امتیاز کل (۱۵۰ پرامپت)",
    "b.ifeval": "پیروی از دستور فارسی (۵۰ پرامپت)",
    "b.tools_all": "مجموعهٔ ابزار فارسی (۵۰ پرامپت)",
    "b.tools_exec": "اجرای صحیح ابزار (۳۵ پرامپت)",
    "b.tools_rest": "خویشتن‌داری بدون ابزار (۱۵ پرامپت)",
    "b.rc_all": "استدلال و فرهنگ فارسی (۵۰ پرامپت)",
    "b.math": "ریاضی و منطق فارسی (۱۵ پرامپت)",
    "b.idiom": "ضرب‌المثل و اصطلاحات (۱۵ پرامپت)",
    "b.prag": "کاربردشناسی و فرهنگ (۱۰ پرامپت)",
    "b.know": "دانش و کدنویسی فارسی (۱۰ پرامپت)",
    "dl.title": "دانلودها",
    "dl.desc": "نسخه‌های بومی LiteRT-LM را برای اجرا روی گوشی یا فایل‌های استاندارد GGUF را برای اجراکننده‌های دسکتاپ و سرورهای محلی دریافت کنید.",
    "dl.mob.t": "گوشی · LiteRT-LM",
    "dl.mob.d": "بستهٔ آمادهٔ اجرا روی موبایل با پشتیبانی یکپارچه از متن فارسی و درک تصویر ۵۱۲×۵۱۲ با دقت INT8.",
    "dl.int8.desc": "بستهٔ کامل چندوجهی شامل رمزگذار تصویر ۵۱۲×۵۱۲ و دیکودر متنی دقیق INT8.",
    "dl.gguf.t": "کامپیوتر · GGUF",
    "dl.gguf.d": "فایل‌های استاندارد GGUF در پنج دقت مختلف، سازگار با llama.cpp، LM Studio، Ollama و برنامه‌های دسکتاپ.",
    "dl.q4.desc": "کوچک‌ترین نسخهٔ کاربردی برای گوشی و لپ‌تاپ‌های کم‌حافظه.",
    "dl.q5.desc": "گامی بالاتر از Q4 با کیفیت بهتر و افزایش حجم اندک.",
    "dl.q6.desc": "نسخهٔ شش‌بیتی باکیفیت؛ پیش‌فرض خوب برای دسکتاپ.",
    "dl.q8.desc": "نسخهٔ هشت‌بیتی، نزدیک‌ترین به دقت کامل میان نسخه‌های کوانتایزه.",
    "dl.bf16.desc": "وزن‌های بدون کوانتیزه‌سازی برای ارزیابی و کارهای بعدی.",
    "apps.t": "برنامه‌های سازگار",
    "apps.d": "برنامه‌های پیشنهادی برای اجرای نسخه‌های LiteRT-LM و GGUF روی گوشی و کامپیوتر.",
    "app.litert": "LiteRT-LM · اندروید",
    "app.ggufmob": "GGUF · اندروید",
    "app.pc": "GGUF · ویندوز / مک / لینوکس",
    "app.pccli": "GGUF · دسکتاپ و ترمینال",
    "app.oss": "GGUF · متن‌باز",
    "uc.title": "ساخته‌شده برای کارهای متمرکز",
    "uc.desc": "پایه‌ای جمع‌وجور که می‌توانید همان‌جا که داده است اجرا، سفارشی و عرضه کنید.",
    "uc1.t": "سندهای خصوصی",
    "uc1.d": "از فایل‌های حساس بدون آپلودشان در هیچ‌جا خلاصه و پیش‌نویس بسازید.",
    "uc2.t": "نوشتن با اولویت فارسی",
    "uc2.d": "نگارش، ویرایش و ترجمهٔ فارسی و انگلیسی روی دستگاه.",
    "uc3.t": "برنامه‌های توکار و آفلاین",
    "uc3.d": "با یک فایل GGUF دستیار را داخل نرم‌افزار دسکتاپ، موبایل یا شبکهٔ ایزوله بگذارید.",
    "uc4.t": "تنظیم دقیق دامنه‌ای",
    "uc4.d": "پایهٔ ۲.۲ میلیاردی آن‌قدر کوچک است که روی یک GPU با داده‌های خودتان سازگار شود.",
    "usage.title": "شروع کار",
    "usage.desc": "یک نسخه را دانلود کنید، هر اجراکنندهٔ GGUF را به آن معرفی کنید و آفلاین گفتگو کنید.",
    "utab.cli": "خط فرمان",
    "utab.server": "سرور",
    "utab.python": "پایتون",
    "usage.servernote": "سپس <code>http://localhost:8080</code> را در مرورگر باز کنید.",
    "faq.title": "سؤالات متداول",
    "faq1.q": "آیا آفلاین کار می‌کند؟",
    "faq1.a": "بله. فقط یک فایل GGUF و یک اجراکنندهٔ محلی لازم است؛ هنگام استنتاج هیچ درخواست شبکه‌ای فرستاده نمی‌شود.",
    "faq2.q": "از چه اجراکننده‌هایی پشتیبانی می‌شود؟",
    "faq2.a": "برنامه‌های GGUF مثل llama.cpp، LM Studio و Ollama روی کامپیوتر، و LiteRT-LM روی گوشی.",
    "faq3.q": "کدام نسخه را انتخاب کنم؟",
    "faq3.a": "Q4_K_M برای گوشی و حافظهٔ کم، Q6_K یا Q8_0 برای کیفیت دسکتاپ و BF16 برای ارزیابی مرجع.",
    "faq5.q": "طول زمینه چقدر است؟",
    "faq5.a": "تا ۲۶۲۱۴۴ موقعیت. زمینهٔ قابل‌استفاده به حافظه و تنظیمات اجراکننده بستگی دارد.",
    "faq8.q": "آیا روی گوشی اجرا می‌شود؟",
    "faq8.a": "بله. از نسخهٔ INT8 در Google AI Edge Gallery یا نسخهٔ Q4_K_M در OffGrid AI استفاده کنید؛ حافظهٔ لازم تقریباً اندازهٔ فایل به‌علاوهٔ فضای کش زمینه است.",
    "nav.docs": "مستندات",
    "docs.title": "مستندات",
    "docs.desc": "مدل چگونه ساخته شده، تنظیمات پشت آن چیست و حالت تفکر را چطور کنترل کنید.",
    "pipe.title": "چگونه ساخته شد",
    "pipe1.t": "مدل پایه",
    "pipe1.d": "یک پایهٔ چندوجهی ۲.۲ میلیارد‌پارامتری با پشتهٔ ۲۴ لایه و توجه هیبریدی.",
    "pipe2.t": "پیش‌آموزش ادامه‌دار",
    "pipe2.d": "متن فارسی، با LoRA (رتبهٔ ۶۴) آموزش داده و در وزن‌ها ادغام شد.",
    "pipe3.t": "تنظیم دقیق نظارت‌شده",
    "pipe3.d": "دستورهای فارسی و انگلیسی، فراخوانی ابزار، تفکر و هم‌ترازی تصویر با LoRA (رتبهٔ ۶۴) و ادغام در وزن‌ها.",
    "pipe4.t": "سالیست پاکت",
    "pipe4.d": "با دقت bfloat16 خروجی گرفته شد و در قالب GGUF (همراه mmproj) و LiteRT-LM چندوجهی بسته‌بندی شد.",
    "mc.title": "کارت مدل",
    "mc.base": "خانوادهٔ مدل",
    "mc.arch": "معماری",
    "mc.archv": "هیبریدی GDN + Attention، متن و تصویر (Vision)",
    "mc.dtype": "دقت اصلی",
    "mc.export": "تاریخ خروجی",
    "rt.title": "نکات اجرا",
    "rt.pad": "شناسهٔ پد",
    "rt.stop": "شناسه‌های توقف",
    "rt.state": "دقت حالت خطی",
    "rt.cache": "کش KV",
    "think.title": "حالت تفکر",
    "think.desc": "در قالب گفتگو، تفکر به‌صورت پیش‌فرض روشن است. برای پاسخ‌های کوتاه‌تر و سریع‌تر enable_thinking=false بدهید.",
    "lic.title": "لایسنس — PolyForm Strict 1.0.0 (فقط استفادهٔ شخصی)",
    "lic.body": "این مدل تحت مجوز رسمی <a href=\"https://polyformproject.org/licenses/strict/1.0.0\" target=\"_blank\" rel=\"noopener noreferrer\" style=\"text-decoration:underline\">PolyForm Strict 1.0.0</a> عرضه شده است. فقط برای استفادهٔ شخصی و غیرتجاری مجاز است؛ هرگونه تغییر، ساخت مدل مشتق‌شده، فروش، استفادهٔ تجاری و بازنشر ممنوع است. تمامی حقوق متعلق به سالیست لبز است.",
    "footer.docs": "مستندات"
  };

  /* ---------- toast ---------- */
  const toastContainer = document.getElementById("toastContainer");
  const toastIcons = {
    success: '<svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };

  function toast(message, type) {
    if (!toastContainer) return;
    const kind = toastIcons[type] ? type : "info";
    const item = document.createElement("div");
    item.className = "toast toast-" + kind;
    item.innerHTML = toastIcons[kind] + "<span>" + message + "</span>";
    toastContainer.appendChild(item);
    setTimeout(function () {
      item.classList.add("removing");
      setTimeout(function () { if (item.parentNode) item.parentNode.removeChild(item); }, 160);
    }, 2400);
  }

  /* ---------- generated SVG: layers, matrix, bit strips ---------- */
  const layerGrid = document.getElementById("layerGrid");
  const layerBlocks = [];

  if (layerGrid) {
    const fragment = document.createDocumentFragment();
    for (let i = 1; i <= 24; i++) {
      const block = document.createElement("div");
      block.className = i % 4 === 0 ? "layer full" : "layer";
      block.textContent = String(i);
      block.style.setProperty("--i", i - 1);
      layerBlocks.push(block);
      fragment.appendChild(block);
    }
    layerGrid.appendChild(fragment);
  }

  document.querySelectorAll("[data-matrix]").forEach(function (g) {
    const size = 14, pitch = 17, n = 8;
    let k = 0;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const rect = document.createElementNS(SVG_NS, "rect");
        rect.setAttribute("x", c * pitch);
        rect.setAttribute("y", r * pitch);
        rect.setAttribute("width", size);
        rect.setAttribute("height", size);
        rect.setAttribute("rx", 3);
        const visible = c <= r;
        rect.setAttribute("class", "cell" + (visible ? " on" : ""));
        rect.style.setProperty("--i", r + c);
        rect.style.setProperty("--o", visible ? (c === r ? 1 : 0.28 + 0.6 * ((c + 1) / (r + 1)) * 0.8).toFixed(2) : 0.55);
        g.appendChild(rect);
        k++;
      }
    }
  });

  document.querySelectorAll("[data-bits]").forEach(function (box) {
    const bits = parseInt(box.getAttribute("data-bits"), 10) || 0;
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 160 22");
    svg.setAttribute("class", "bits-svg");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", bits + " / 16 bit");
    for (let i = 0; i < 16; i++) {
      const rect = document.createElementNS(SVG_NS, "rect");
      rect.setAttribute("x", i * 10 + 0.6);
      rect.setAttribute("y", 2);
      rect.setAttribute("width", 8.4);
      rect.setAttribute("height", 18);
      rect.setAttribute("rx", 2.2);
      rect.setAttribute("class", "bit" + (i < bits ? " on" : ""));
      rect.style.setProperty("--i", i);
      svg.appendChild(rect);
    }
    box.appendChild(svg);
  });

  /* ---------- word-mask headings ---------- */
  function splitWords(el) {
    const text = el.textContent.trim();
    if (!text) return;
    el.setAttribute("aria-label", text);
    el.textContent = "";
    const words = text.split(/\s+/);
    words.forEach(function (word, i) {
      const outer = document.createElement("span");
      outer.className = "w";
      outer.setAttribute("aria-hidden", "true");
      const inner = document.createElement("span");
      inner.className = "wi";
      inner.style.setProperty("--wi", i);
      inner.textContent = word;
      outer.appendChild(inner);
      el.appendChild(outer);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
  }

  /* ---------- nav lens ---------- */
  const navLinks = document.getElementById("navLinks");
  const navLens = document.getElementById("navLens");
  const navAnchors = navLinks ? Array.prototype.slice.call(navLinks.querySelectorAll("a[data-nav]")) : [];
  let activeNav = null;

  function positionLens() {
    if (!navLens) return;
    const active = navAnchors.filter(function (a) { return a.getAttribute("data-nav") === activeNav; })[0];
    if (!active || window.getComputedStyle(navLens).display === "none") {
      navLens.classList.remove("on");
      return;
    }
    navLens.style.setProperty("--lx", active.offsetLeft + "px");
    navLens.style.setProperty("--lw", active.offsetWidth + "px");
    navLens.classList.add("on");
  }

  function setActiveNav(id) {
    if (id === activeNav) return;
    activeNav = id;
    navAnchors.forEach(function (a) {
      const on = a.getAttribute("data-nav") === id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    positionLens();
  }

  /* ---------- language ---------- */
  function updateLayerTitles(lang) {
    layerBlocks.forEach(function (block, index) {
      const n = index + 1;
      const kind = n % 4 === 0 ? (lang === "fa" ? "توجه کامل" : "full attention") : (lang === "fa" ? "توجه خطی" : "linear attention");
      block.title = (lang === "fa" ? "لایهٔ " : "Layer ") + n + " — " + kind;
    });
  }

  function setLang(lang, silent) {
    const next = lang === "fa" ? "fa" : "en";
    const dict = I18N[next];
    root.lang = next;
    root.dir = next === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key === "dl.btn") {
        const holder = el.closest("[data-variant]");
        const variant = holder.getAttribute("data-label") || holder.getAttribute("data-variant").toUpperCase();
        el.textContent = (next === "fa" ? "دانلود " : "Download ") + variant;
      } else if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      const key = "aria." + el.getAttribute("data-i18n-aria");
      if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
    });

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === next);
    });

    document.querySelectorAll("[data-split]").forEach(splitWords);

    document.title = next === "fa" ? "سالیست پاکت — سالیست لبز" : "Salist Pocket — Salist Labs";
    updateLayerTitles(next);
    if (!silent) { try { localStorage.setItem("site-lang", next); } catch (err) { /* ignore */ } }
    requestAnimationFrame(function () { positionLens(); measureMarquee(); if (typeof placeAllLenses === "function") placeAllLenses(); });
  }

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLang(btn.getAttribute("data-lang")); });
  });

  /* ---------- theme ---------- */
  const sunIcon = '<svg id="themeIcon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const moonIcon = '<svg id="themeIcon" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function setTheme(theme, silent) {
    const next = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    if (!silent) { try { localStorage.setItem("theme", next); } catch (err) { /* ignore */ } }
    const current = document.getElementById("themeIcon");
    if (current) current.outerHTML = next === "dark" ? sunIcon : moonIcon;
  }

  setTheme(root.getAttribute("data-theme") || "dark", true);

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ---------- marquee ---------- */
  const marquees = Array.prototype.slice.call(document.querySelectorAll(".marquee-track")).map(function (el) {
    return { el: el, dir: parseInt(el.getAttribute("data-dir"), 10) || -1, x: 0, w: 0 };
  });

  function measureMarquee() {
    marquees.forEach(function (m) {
      const group = m.el.querySelector(".marquee-group");
      m.w = group ? group.getBoundingClientRect().width : 0;
      if (m.dir > 0 && m.x === 0) m.x = -m.w;
    });
  }

  /* initial language (after marquee state exists) */
  setLang(root.lang === "fa" ? "fa" : "en", true);

  /* ---------- tabs ---------- */
  const tabBars = Array.prototype.slice.call(document.querySelectorAll(".lg-tab-bar"));
  function placeLens(bar, scroll) {
    const lens = bar.querySelector(".lg-tab-lens");
    const active = bar.querySelector(".lg-tab.active");
    if (!lens || !active || !active.offsetWidth) return;
    lens.style.setProperty("--lx", active.offsetLeft + "px");
    lens.style.setProperty("--lw", active.offsetWidth + "px");
    lens.classList.add("ready");
    if (scroll && bar.scrollWidth > bar.clientWidth + 2) active.scrollIntoView({ inline: "center", block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
  }
  function placeAllLenses() { tabBars.forEach(function (b) { placeLens(b, false); }); }

  tabBars.forEach(function (bar) {
    const tabs = Array.prototype.slice.call(bar.querySelectorAll(".lg-tab"));
    const panelSelector = bar.classList.contains("arch-tabs") ? ".arch-panel" : (bar.classList.contains("bench-tabs") ? "" : ".usage-panel");
    const panels = panelSelector ? Array.prototype.slice.call(document.querySelectorAll(panelSelector)) : [];

    tabs.forEach(function (tab, ti) {
      tab.addEventListener("keydown", function (event) {
        const rtl = root.dir === "rtl";
        let step = 0;
        if (event.key === "ArrowRight") step = rtl ? -1 : 1;
        else if (event.key === "ArrowLeft") step = rtl ? 1 : -1;
        else return;
        event.preventDefault();
        const next = tabs[(ti + step + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
      tab.addEventListener("click", function () {
        const key = tab.getAttribute("data-tab");
        tabs.forEach(function (item) {
          const active = item === tab;
          item.classList.toggle("active", active);
          if (active) {
            item.setAttribute("data-selected", "");
            item.setAttribute("aria-selected", "true");
          } else {
            item.removeAttribute("data-selected");
            item.setAttribute("aria-selected", "false");
          }
        });
        panels.forEach(function (panel) {
          panel.classList.toggle("active", panel.getAttribute("data-content") === key);
        });
        placeLens(bar, true);
      });
    });
  });
  placeAllLenses();
  window.addEventListener("resize", placeAllLenses);
  window.addEventListener("load", placeAllLenses);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeAllLenses);

  /* ---------- staggered reveal ---------- */
  document.querySelectorAll(".stats-grid, .card-grid, .download-grid, .faq-grid, .two-col").forEach(function (group) {
    Array.prototype.slice.call(group.children).forEach(function (child, index) {
      child.style.setProperty("--d", ((index % 4) * 80) + "ms");
    });
  });

  function animateCounter(el) {
    if (!el || el.dataset.counted) return;
    el.dataset.counted = "1";
    const raw = el.textContent.trim();
    const match = raw.match(/^([\d.]+)([A-Za-z]*)$/);
    if (!match) return;
    const target = parseFloat(match[1]);
    const suffix = match[2];
    const decimals = (match[1].split(".")[1] || "").length;
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = raw;
    }
    requestAnimationFrame(frame);
  }

  const revealItems = document.querySelectorAll(".reveal, #layerGrid");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        if (entry.target.id === "layerGrid") return;
        if (entry.target.classList.contains("stat")) animateCounter(entry.target.querySelector(".stat-n"));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("in-view"); });
  }

  /* ---------- mobile menu ---------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  function closeMenu() {
    if (!nav) return;
    nav.classList.remove("open");
    if (burger) burger.setAttribute("aria-expanded", "false");
  }
  if (burger && nav) {
    burger.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) nav.classList.remove("hide");
    });
    navAnchors.forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("click", function (event) { if (!nav.contains(event.target)) closeMenu(); });
    document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeMenu(); });
  }

  /* ---------- 3D card tilt (only while hovering, rAF-throttled) ---------- */
  if (canHover && !reduceMotion) {
    document.querySelectorAll(".solid-card, .faq-item").forEach(function (card) {
      let raf = 0, ev = null;
      function apply() {
        raf = 0;
        if (!ev) return;
        const rect = card.getBoundingClientRect();
        const px = (ev.clientX - rect.left) / rect.width;
        const py = (ev.clientY - rect.top) / rect.height;
        const k = rect.height > 380 ? 0.4 : 1;
        card.style.transform = "perspective(900px) rotateX(" + ((0.5 - py) * 7 * k).toFixed(2) + "deg) rotateY(" + ((px - 0.5) * 7 * k).toFixed(2) + "deg) translateY(-3px)";
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
      }
      card.addEventListener("pointermove", function (event) {
        if (event.pointerType === "touch") return;
        ev = event;
        if (!raf) raf = requestAnimationFrame(apply);
      });
      card.addEventListener("pointerleave", function () {
        ev = null;
        card.style.transform = "";
      });
    });

    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("pointermove", function (event) {
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
        btn.style.translate = dx.toFixed(1) + "px " + dy.toFixed(1) + "px";
      });
      btn.addEventListener("pointerleave", function () { btn.style.translate = "0 0"; });
    });
  }

  /* ---------- hero spotlight ---------- */
  if (canHover && !reduceMotion) {
    const hs = document.getElementById("hero");
    let hraf = 0, hev = null;
    if (hs) hs.addEventListener("pointermove", function (event) {
      hev = event;
      if (hraf) return;
      hraf = requestAnimationFrame(function () {
        hraf = 0;
        const r = hs.getBoundingClientRect();
        hs.style.setProperty("--hx", (hev.clientX - r.left) + "px");
        hs.style.setProperty("--hy", (hev.clientY - r.top) + "px");
      });
    });
  }

  /* ---------- scroll engine: one rAF, cached geometry, visibility-gated ---------- */
  const progressBar = document.getElementById("progressBar");
  const toTop = document.getElementById("toTop");
  const heroSection = document.getElementById("hero");
  const wordmark = document.getElementById("wordmark");
  const heroCopy = document.getElementById("heroCopy");
  const heroVisual = document.getElementById("heroVisual");
  const heroOrbit = document.getElementById("heroOrbit");
  const parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]")).map(function (el) {
    return { el: el, parent: el.parentElement, speed: parseFloat(el.getAttribute("data-parallax")) || 0, top: 0, h: 0, visible: false };
  });
  const marqueeBox = document.querySelector(".marquee");
  const sectionIds = navAnchors.map(function (a) { return a.getAttribute("data-nav"); });
  const sectionEls = navAnchors.map(function (a) { return document.getElementById(a.getAttribute("data-nav")); });

  let vh = window.innerHeight;
  let docMax = 1, heroH = 1, gridTop = 0, gridH = 0, secTops = [];
  let lastLit = -1, lastY = window.scrollY, vel = 0, lastScrollY = window.scrollY;
  let heroVisible = true, marqueeVisible = false, gridVisible = false;
  let ticking = false, idleFrames = 0, ttShown = false;

  function absTop(el) {
    let t = 0;
    while (el) { t += el.offsetTop; el = el.offsetParent; }
    return t;
  }

  function measure() {
    vh = window.innerHeight;
    docMax = Math.max(1, root.scrollHeight - vh);
    heroH = heroSection ? heroSection.offsetHeight : 1;
    secTops = sectionEls.map(function (s) { return s ? absTop(s) : 0; });
    parallaxEls.forEach(function (p) { p.top = absTop(p.parent); p.h = p.parent.offsetHeight; });
    if (layerGrid) { gridTop = absTop(layerGrid); gridH = layerGrid.offsetHeight; }
    measureMarquee();
  }

  function track(el, cb) {
    if (!el || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (entries) { cb(entries[0].isIntersecting); }, { rootMargin: "200px 0px" }).observe(el);
  }
  track(heroSection, function (v) { heroVisible = v; schedule(); });
  track(marqueeBox, function (v) { marqueeVisible = v; schedule(); });
  track(layerGrid, function (v) { gridVisible = v; schedule(); });
  parallaxEls.forEach(function (p) { track(p.parent, function (v) { p.visible = v; schedule(); }); });

  function schedule() {
    idleFrames = 0;
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }

  function frame() {
    const y = window.scrollY;
    vel += ((y - lastY) - vel) * 0.12;
    lastY = y;

    if (progressBar) progressBar.style.transform = "scaleX(" + (y / docMax).toFixed(4) + ")";

    if (toTop) {
      const show = y > vh * 0.8;
      if (show !== ttShown) { ttShown = show; toTop.classList.toggle("show", show); }
      if (show) toTop.style.setProperty("--p", Math.min(1, y / docMax).toFixed(3));
    }

    if (nav) {
      nav.classList.toggle("scrolled", y > 20);
      const delta = y - lastScrollY;
      if (!nav.classList.contains("open")) {
        if (delta > 6 && y > 320) nav.classList.add("hide");
        else if (delta < -4 || y < 200) nav.classList.remove("hide");
      }
      lastScrollY = y;
      let current = null;
      for (let i = 0; i < secTops.length; i++) if (secTops[i] - y <= vh * 0.4) current = sectionIds[i];
      setActiveNav(current);
    }

    if (!reduceMotion) {
      if (wordmark && y < vh * 1.3) {
        const wp = Math.min(1, y / (vh * 0.55));
        wordmark.style.opacity = (1 - wp).toFixed(3);
        wordmark.style.transform = "translate3d(0," + (y * 0.45).toFixed(1) + "px,0) scale(" + (1 - wp * 0.06).toFixed(3) + ")";
      }
      if (heroVisible && heroSection) {
        const hp = Math.min(1, Math.max(0, y / (heroH * 0.95)));
        if (heroCopy) heroCopy.style.transform = "translate3d(0," + (hp * -60).toFixed(1) + "px,0)";
        if (heroVisual) heroVisual.style.transform = "translate3d(0," + (hp * 50).toFixed(1) + "px,0) scale(" + (1 - hp * 0.08).toFixed(3) + ")";
        if (heroOrbit) heroOrbit.style.rotate = (y * 0.09).toFixed(2) + "deg";
      }

      parallaxEls.forEach(function (p) {
        if (!p.visible) return;
        const d = (p.top + p.h / 2 - y) - vh / 2;
        p.el.style.translate = "0 " + (d * p.speed).toFixed(1) + "px";
      });

      if (marqueeVisible) {
        const clamped = Math.max(-40, Math.min(40, vel));
        marquees.forEach(function (m) {
          if (!m.w) return;
          m.x += (0.7 + Math.abs(clamped) * 0.4) * m.dir;
          if (m.dir < 0 && m.x <= -m.w) m.x += m.w;
          if (m.dir > 0 && m.x >= 0) m.x -= m.w;
          m.el.style.transform = "translate3d(" + m.x.toFixed(1) + "px,0,0) skewX(" + (clamped * -0.25).toFixed(2) + "deg)";
        });
      }

    }

    const scrolling = Math.abs(vel) > 0.05;
    idleFrames = scrolling ? 0 : idleFrames + 1;
    if (marqueeVisible && !reduceMotion) requestAnimationFrame(frame);
    else if (idleFrames < 20) requestAnimationFrame(frame);
    else ticking = false;
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", function () { measure(); positionLens(); schedule(); });
  window.addEventListener("load", function () { measure(); positionLens(); schedule(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); positionLens(); schedule(); });
  if ("ResizeObserver" in window) new ResizeObserver(function () { measure(); }).observe(root);
  document.querySelectorAll(".lg-tab").forEach(function (t) { t.addEventListener("click", function () { setTimeout(measure, 60); }); });
  measure();
  schedule();

  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });

  /* ---------- benchmark expand / collapse ---------- */
  I18N.en["bench.less"] = "Show fewer benchmarks";
  const benchToggle = document.getElementById("benchToggle");
  const benchWrap = document.getElementById("benchTable");
  if (benchToggle && benchWrap) {
    benchToggle.addEventListener("click", function () {
      const open = benchWrap.classList.toggle("collapsed") === false;
      benchToggle.setAttribute("aria-expanded", open ? "true" : "false");
      benchToggle.classList.toggle("open", open);
      const label = benchToggle.querySelector("span");
      const key = open ? "bench.less" : "bench.more";
      label.setAttribute("data-i18n", key);
      label.textContent = I18N[root.lang === "fa" ? "fa" : "en"][key];
      setTimeout(measure, 950);
    });
  }

  /* ---------- copy ---------- */
  function legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  const copiedText = function () { return root.lang === "fa" ? "در کلیپ‌بورد کپی شد." : "Copied to clipboard."; };
  const copyFailed = function () { return root.lang === "fa" ? "کپی نشد؛ دستی انتخاب کنید." : "Copy failed. Select manually."; };

  document.querySelectorAll(".copy-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const block = button.closest(".code-block");
      const pre = block ? block.querySelector("pre") : null;
      if (!pre) return;
      const text = pre.innerText;
      const done = function (ok) {
        toast(ok ? copiedText() : copyFailed(), ok ? "success" : "error");
        const use = button.querySelector("use");
        if (ok && use) { use.setAttribute("href", "#i-check"); setTimeout(function () { use.setAttribute("href", "#i-copy"); }, 1500); }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
      } else {
        done(legacyCopy(text));
      }
    });
  });

  /* ---------- downloads & placeholders ---------- */
  const linkPending = function () { return root.lang === "fa" ? "لینک این نسخه هنوز اضافه نشده است." : "Link not set yet."; };

  document.querySelectorAll("[data-variant]").forEach(function (button) {
    button.addEventListener("click", function () {
      const url = DOWNLOADS[button.getAttribute("data-variant")];
      if (!url || url === "#") { toast(linkPending(), "info"); return; }
      window.open(url, "_blank", "noopener");
    });
  });

  document.querySelectorAll("[data-bench-file]").forEach(function (button) {
    button.addEventListener("click", function () {
      const fname = button.getAttribute("data-bench-file");
      const content = (typeof BENCH_FILES !== "undefined" && BENCH_FILES[fname]) ? BENCH_FILES[fname] : null;
      if (content) {
        const blob = new Blob([content], { type: "application/jsonl;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = fname;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        toast(root.lang === "fa" ? "دانلود «" + fname + "» آغاز شد." : "Downloading " + fname, "success");
      } else {
        window.open("benchmarks/" + fname, "_blank", "noopener");
      }
    });
  });

  /* ---------- Vision demo tabs & live streaming canvas (LFM3 style) ---------- */
  I18N.en["vis.play"] = "Play";
  I18N.en["vd.scene.q"] = "Prompt: What objects do you see, and what is on the left?";
  I18N.en["vd.scene.a"] = "Describes spatial relationships (left/right/top), colors, counts, and scene context in natural Persian or English.";
  I18N.en["vd.chart.q"] = "Prompt: Summarize the chart trend and report the peak value.";
  I18N.en["vd.chart.a"] = "Reads UI screenshots, tables, and plots and returns key takeaways or structured JSON.";

  const visDemoQ = document.getElementById("visDemoQ");
  const visDemoA = document.getElementById("visDemoA");
  let activeVDemo = "ocr";
  function renderVDemo(key) {
    activeVDemo = key;
    const dict = I18N[root.lang === "fa" ? "fa" : "en"];
    if (visDemoQ) { visDemoQ.setAttribute("data-i18n", "vd." + key + ".q"); visDemoQ.textContent = dict["vd." + key + ".q"] || ""; }
    if (visDemoA) { visDemoA.setAttribute("data-i18n", "vd." + key + ".a"); visDemoA.textContent = dict["vd." + key + ".a"] || ""; }
  }
  document.querySelectorAll("[data-vdemo]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("[data-vdemo]").forEach(function (b) { b.classList.toggle("active", b === btn); });
      renderVDemo(btn.getAttribute("data-vdemo"));
    });
  });

  (function initVisionCanvas() {
    const canvas = document.getElementById("visCanvas");
    const pauseBtn = document.getElementById("visPauseBtn");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    let paused = reduceMotion;
    let t = 0;

    function updateBtn() {
      if (!pauseBtn) return;
      const span = pauseBtn.querySelector("span");
      const key = paused ? "vis.play" : "vis.pause";
      if (span) { span.setAttribute("data-i18n", key); span.textContent = I18N[root.lang === "fa" ? "fa" : "en"][key]; }
    }
    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () { paused = !paused; updateBtn(); });
      updateBtn();
    }

    function draw() {
      const w = canvas.width, h = canvas.height;
      const isLight = root.getAttribute("data-theme") === "light";
      const bg = isLight ? "#f0f0f2" : "#1c1c1f";
      const boxFill = isLight ? "#ffffff" : "#141416";
      const stroke = isLight ? "#d2d2d7" : "#38383e";
      const fg = isLight ? "#1d1d1f" : "#ffffff";
      const muted = isLight ? "#86868b" : "#8e8e93";

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // 1) 512x512 Patch Grid (left)
      const gx = 16, gy = 30, gs = 88, cells = 6, cs = gs / cells;
      const scanIdx = Math.floor(t * 6) % (cells * cells);
      for (let r = 0; r < cells; r++) {
        for (let c = 0; c < cells; c++) {
          const idx = r * cells + c;
          const active = idx === scanIdx;
          ctx.fillStyle = active ? fg : boxFill;
          ctx.fillRect(gx + c * cs + 1, gy + r * cs + 1, cs - 2, cs - 2);
          ctx.strokeStyle = stroke;
          ctx.strokeRect(gx + c * cs + 1, gy + r * cs + 1, cs - 2, cs - 2);
        }
      }
      ctx.fillStyle = muted;
      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("512×512", gx + gs / 2, gy + gs + 18);

      // 2) Vision Encoder box
      const ex = 148, ey = 46, ew = 84, eh = 56;
      ctx.fillStyle = boxFill; ctx.strokeStyle = stroke;
      ctx.beginPath(); ctx.roundRect(ex, ey, ew, eh, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fg; ctx.font = "bold 11px monospace";
      ctx.fillText("ViT INT8", ex + ew / 2, ey + 26);
      ctx.fillStyle = muted; ctx.font = "10px monospace";
      ctx.fillText("Patches", ex + ew / 2, ey + 42);

      // 3) Projector / 196 tokens
      const px = 266, py = 46, pw = 76, ph = 56;
      ctx.fillStyle = boxFill; ctx.strokeStyle = stroke;
      ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = fg; ctx.font = "bold 11px monospace";
      ctx.fillText("196 tok", px + pw / 2, py + 26);
      ctx.fillStyle = muted; ctx.font = "10px monospace";
      ctx.fillText("Merger", px + pw / 2, py + 42);

      // 4) Salist Pocket Hybrid LM
      const lx = 374, ly = 36, lw = 72, lh = 76;
      ctx.fillStyle = boxFill; ctx.strokeStyle = fg; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 12); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 1;
      ctx.fillStyle = fg; ctx.font = "bold 11px monospace";
      ctx.fillText("Salist", lx + lw / 2, ly + 34);
      ctx.fillStyle = muted; ctx.font = "10px monospace";
      ctx.fillText("2.2B LM", lx + lw / 2, ly + 50);

      // Animated streaming token pulses along paths
      const links = [[gx + gs + 4, 74, ex - 4, 74], [ex + ew + 4, 74, px - 4, 74], [px + pw + 4, 74, lx - 4, 74]];
      links.forEach(function (ln, idx) {
        ctx.strokeStyle = stroke;
        ctx.beginPath(); ctx.moveTo(ln[0], ln[1]); ctx.lineTo(ln[2], ln[3]); ctx.stroke();
        const prog = (t * 0.9 + idx * 0.33) % 1;
        const dotX = ln[0] + (ln[2] - ln[0]) * prog;
        ctx.fillStyle = fg;
        ctx.beginPath(); ctx.arc(dotX, ln[1], 3.2, 0, Math.PI * 2); ctx.fill();
      });

      if (!paused) t += 0.018;
      requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ---------- Animated Benchmark Radar Chart (LFM3 style) ---------- */
  (function initRadar() {
    const svg = document.getElementById("benchRadar");
    const legend = document.getElementById("radarLegend");
    const replay = document.getElementById("radarReplayBtn");
    if (!svg) return;
    const cx = 130, cy = 110, R = 74;
    const axes = [
      { label: "IFEval", vals: [70.0, 80.0, 18.0, 10.0] },
      { label: "Tools", vals: [94.0, 30.0, 30.0, 30.0] },
      { label: "Math", vals: [80.0, 86.7, 46.7, 0.0] },
      { label: "Culture", vals: [50.0, 30.0, 10.0, 20.0] }
    ];
    const colors = ["var(--fg-primary)", "var(--fg-muted)", "var(--border-strong)", "var(--bg-surface-active)"];
    const names = BENCH.models;

    let out = "";
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      const pts = axes.map(function (_, i) {
        const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        return (cx + Math.cos(a) * R * f).toFixed(1) + "," + (cy + Math.sin(a) * R * f).toFixed(1);
      }).join(" ");
      out += '<polygon class="radar-grid" points="' + pts + '"/>';
    });
    axes.forEach(function (ax, i) {
      const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
      const x2 = cx + Math.cos(a) * R, y2 = cy + Math.sin(a) * R;
      const lx = cx + Math.cos(a) * (R + 18), ly = cy + Math.sin(a) * (R + 14) + 3;
      out += '<line class="radar-axis" x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
      out += '<text class="radar-lbl" x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle">' + ax.label + "</text>";
    });
    [3, 2, 1, 0].forEach(function (mIdx) {
      const pts = axes.map(function (ax, i) {
        const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
        const r = R * (ax.vals[mIdx] / 100);
        return (cx + Math.cos(a) * r).toFixed(1) + "," + (cy + Math.sin(a) * r).toFixed(1);
      }).join(" ");
      const cls = mIdx === 0 ? "radar-poly us" : "radar-poly";
      out += '<polygon class="' + cls + '" pathLength="1" stroke="' + colors[mIdx] + '" fill="' + colors[mIdx] + '" points="' + pts + '"/>';
    });
    svg.innerHTML = out;
    function renderPolys(progress) {
      const ease = 1 - Math.pow(1 - progress, 3);
      const polys = svg.querySelectorAll(".radar-poly");
      [3, 2, 1, 0].forEach(function (mIdx, idx) {
        const pts = axes.map(function (ax, i) {
          const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
          const r = R * (ax.vals[mIdx] / 100) * ease;
          return (cx + Math.cos(a) * r).toFixed(1) + "," + (cy + Math.sin(a) * r).toFixed(1);
        }).join(" ");
        if (polys[idx]) polys[idx].setAttribute("points", pts);
      });
    }
    let radarRaf = null;
    function playRadar() {
      if (radarRaf) cancelAnimationFrame(radarRaf);
      const start = performance.now();
      const dur = 750;
      function step(now) {
        const p = Math.min(1, (now - start) / dur);
        renderPolys(p);
        if (p < 1) radarRaf = requestAnimationFrame(step);
      }
      renderPolys(0);
      radarRaf = requestAnimationFrame(step);
    }
    if (legend) {
      const swatchColors = ["var(--fg-primary)", "var(--fg-muted)", "var(--border-strong)", "var(--bg-surface-active)"];
      legend.innerHTML = names.map(function (n, i) {
        return '<span><i style="background:' + swatchColors[i] + '"></i>' + n + "</span>";
      }).join("");
    }
    if (replay) replay.addEventListener("click", playRadar);
  })();

  document.querySelectorAll(".arch-panel .two-col > .solid-card:first-child .card-top").forEach(function (head) {
    head.addEventListener("click", function () {
      if (window.innerWidth > 900) return;
      const card = head.closest(".solid-card");
      if (card) card.classList.toggle("arch-desc-open");
    });
  });

  document.querySelectorAll("[data-placeholder]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const name = link.getAttribute("data-placeholder");
      toast(root.lang === "fa" ? "لینک «" + name + "» هنوز اضافه نشده است." : name + " link not set yet.", "info");
    });
  });
})();
