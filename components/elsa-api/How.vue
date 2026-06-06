<template>
  <section class="flex justify-center bg-[#F4F8FF] md:bg-[url('@/assets/images/elsa-api/how-elsa-bg.png')] bg-cover bg-no-repeat relative lg:py-20 lg:px-32 py-12 px-4">
    <div id="how-it-work" class="w-[840px] lg:w-[1180px]">
        <h1 class="text-center text-2xl lg:text-4xl lg:leading-[3.375rem] font-bold mb-8 lg:mb-16 text-[#333333]">
            How does ELSA API work?
        </h1>
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-10">
            <div class="col-span-2 lg:col-span-1 text-xl lg:text-3xl text-[#333333]">
                <div class="font-bold leading-8 lg:leading-[3rem] flex gap-y-4 api-io">
                    <span class="rounded-full text-white bg-[#19114C] lg:text-base text-sm flex w-9 h-9 lg:w-11 lg:h-11 mr-4 items-center justify-center">1</span>API input
                </div>
                <div class="lg:w-0 w-80 h-[10.5rem]  border-l-[#19114C] border-dashed border-l-2 m-4 lg:m-5">
                    <div class="pl-8 lg:hidden block">
                        <ul class="list-disc text-base leading-7 lg:text-xl lg:leading-9 text-[#333333] text-justify">
                            <li>
                                <strong>Unscripted:</strong> spontaneous speech where the ELSA server will recognize what the user said and then score it.
                            </li>
                            <li>
                                <strong>Scripted:</strong> pre-defined text for the user to read and ELSA gives feedback.
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="font-bold leading-8 lg:leading-[3rem] flex gap-y-4 api-io">
                    <span class="rounded-full text-white bg-[#19114C] lg:text-base text-sm flex w-9 h-9 lg:w-11 lg:h-11 mr-4 items-center justify-center">2</span>API output
                </div>
            </div>
            <div class="mt-0 col-span-2 lg:col-span-3 ">
                <div class="grid grid-cols-6 gap-8">
                    <div class="col-span-3 hidden lg:block">
                        <img src="@/assets/images/elsa-api/api-input.svg" alt=""/>
                    </div>
                    <div class="col-span-6 lg:col-span-3 hidden lg:block">
                        <ul class="list-disc text-base leading-7 lg:text-xl lg:leading-9 text-[#333333] text-justify api-io-text">
                            <li>
                                <strong>Unscripted:</strong> spontaneous speech where the ELSA server will recognize what the user said and then score it.

                            </li>
                            <li>
                                <strong>Scripted:</strong> pre-defined text for the user to read and ELSA gives feedback.
                            </li>
                        </ul>
                    </div>
                    <div class="col-span-6 hidden lg:block">
                        <hr class="mt-5 mb-1">
                    </div>
                    <div class="col-span-6">
                        <p class="text-base leading-7 lg:text-xl lg:leading-9 text-[#333333] xl:pt-3">Real-time feedback and recommendations to improve English skills</p>
                    </div>
                </div>
            </div>
            <div class="mt-0 col-span-2 lg:col-span-3 lg:col-start-2">
                <h2 class="text-lg lg:text-2xl font-bold leading-9 text-[#333333]">
                    [Demo] API output feedback
                </h2>
                <div class='flex max-w-sm bg-white rounded-2xl mx-auto flex-col mt-6 demo-api-mobile'>
                    <div class="flex items-center justify-between accordion w-[93.5%] mx-3 mt-4 pb-4 active">
                        <div>
                            <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/overall.svg" alt=""/>
                            <a class="text-transparent bg-clip-text bg-gradient-to-b from-[#29F4FF] to-[#5258ffaf] ga-track font-bold">Overall</a>
                        </div>
                        <div>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="arrow-up">
                                <path d="M16 14L12 10L8 14" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" class="hidden arrow-down">
                                <path d="M16.3379 10.0098L12.3379 14.0123L8.33789 10.0098" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div id="overall" class="panel p-4">
                        <div class="flex items-center flex-col gap-y-3.5">
                            <img src="@/assets/images/elsa-api/overall-score.svg" alt="" class="w-40"/>
                            <div class="mt-0 col-span-2 flex items-center justify-center">
                                <div class="grid grid-cols-2 gap-2">
                                    <div class="col-span-1">
                                        <img src="@/assets/images/elsa-api/competent.svg" alt="" class="w-56"/>
                                    </div>
                                    <div class="col-span-1">
                                        <img src="@/assets/images/elsa-api/academic.svg" alt="" class="w-56"/>
                                    </div>
                                    <div class="col-span-1">
                                        <img src="@/assets/images/elsa-api/intermediate.svg" alt="" class="w-56"/>
                                    </div>
                                    <div class="col-span-1">
                                        <img src="@/assets/images/elsa-api/independent.svg" alt="" class="w-56"/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between accordion border-t-[1px] w-[93.5%] mx-3 mb-4 pt-4">
                        <div>
                            <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/pronunciation.svg" alt=""/>
                            <a class="from-[#29F4FF] to-[#5257FF] ga-track font-bold">Pronunciation</a>
                        </div>
                        <div>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hidden arrow-up">
                                <path d="M16 14L12 10L8 14" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" class="arrow-down">
                                <path d="M16.3379 10.0098L12.3379 14.0123L8.33789 10.0098" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div id="pronunciation" class="panel p-4 hidden">
                        <div class="flex items-center flex-col gap-y-8">
                            <img src="@/assets/images/elsa-api/intermediate-score.svg" alt=""/>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-4 flex">Areas for Improvement</h4>
                                <img src="@/assets/images/elsa-api/skill.png" alt="" class="w-56"/>
                            </div>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-4">Suggestions for Improvement</h4>
                                <img src="@/assets/images/elsa-api/video-tutorial-1.png" alt="" class="w-full mb-4"/>
                                <img src="@/assets/images/elsa-api/video-tutorial-2.png" alt="" class="w-full"/>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between accordion border-t-[1px] w-[93.5%] mx-3 mb-4 pt-4">
                        <div>
                            <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/intonation.svg" alt=""/>
                            <a class="from-[#FC2AC2] to-[#FFB84E] ga-track font-bold">Intonation</a>
                        </div>
                        <div>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hidden arrow-up">
                                <path d="M16 14L12 10L8 14" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" class="arrow-down">
                                <path d="M16.3379 10.0098L12.3379 14.0123L8.33789 10.0098" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div id="intonation" class="panel p-4 hidden">
                        <div class="flex items-center flex-col gap-y-8">
                            <img src="@/assets/images/elsa-api/improvement-score.svg" alt=""/>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-4 flex">Average Pitch Variation</h4>
                                <img src="@/assets/images/elsa-api/little-variation.svg" alt="" class="w-40 m-auto"/>
                            </div>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-4">Volume Variation Score</h4>
                                <img src="@/assets/images/elsa-api/natural.svg" alt="" class="w-40 m-auto"/>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between accordion border-t-[1px] w-[93.5%] mx-3 mb-4 pt-4">
                        <div>
                            <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/fluency.svg" alt=""/>
                            <a class="from-[#FFF35C] to-[#EF7B32] ga-track font-bold">Fluency</a>
                        </div>
                        <div>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hidden arrow-up">
                                <path d="M16 14L12 10L8 14" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" class="arrow-down">
                                <path d="M16.3379 10.0098L12.3379 14.0123L8.33789 10.0098" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div id="fluency" class="panel p-4 hidden">
                        <div class="flex items-center flex-col gap-y-8">
                            <img src="@/assets/images/elsa-api/intermediate-score.svg" alt=""/>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-4">Average Pace</h4>
                                <img src="@/assets/images/elsa-api/Pace.png" alt="" class="w-56 m-auto"/>
                            </div>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-2">Suggestions for Improvement</h4>
                                <p class="text-sm text-[#121131] mb-2">Maintaining your pace between 100 wpm and 140 wpm will help you keep your audience engaged.</p>
                                <span class="flex text-xs text-[#33B6FF] font-semibold items-center mb-3 underline"><img src="@/assets/images/elsa-api/circle-star.png" alt="" class="w-6"/> Tips and tricks to improve</span>
                                <img src="@/assets/images/elsa-api/video-tutorial-3.png" alt=""/>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between accordion border-t-[1px] w-[93.5%] mx-3 mb-4 pt-4">
                        <div>
                            <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/grammar.svg" alt=""/>
                            <a class="from-[#FF52E3] to-[#2980FF] ga-track font-bold">Grammar</a>
                        </div>
                        <div>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hidden arrow-up">
                                <path d="M16 14L12 10L8 14" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" class="arrow-down">
                                <path d="M16.3379 10.0098L12.3379 14.0123L8.33789 10.0098" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div id="grammar" class="panel p-4 hidden">
                        <div class="flex items-center flex-col gap-y-8">
                            <img src="@/assets/images/elsa-api/advanced-score.svg" alt=""/>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-4">Top Errors</h4>
                                <div class="grid grid-cols-1 gap-4">
                                    <div class="col-span-1 h-9 bg-[#5856d627] flex items-center rounded-md pl-4">
                                        Word Order - 6 mistakes
                                    </div>
                                    <div class="col-span-1 h-9 bg-[#5856d627] flex items-center rounded-md pl-4">
                                        Verb Form - 5 mistakes
                                    </div>
                                    <div class="col-span-1 h-9 bg-[#5856d627] flex items-center rounded-md pl-4">
                                        Article - 4 mistakes
                                    </div>
                                </div>
                            </div>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-2">Suggestions for Improvement</h4>
                                <p class="text-sm text-[#121131] mb-2">Good grammar gives clarity and structure to your speech.</p>
                                <span class="flex text-xs text-[#33B6FF] font-semibold items-center mb-3 underline" href="#0"><img src="@/assets/images/elsa-api/circle-star.png" alt="" class="w-6"/> Additional resources for Verb Form</span>
                                <img src="@/assets/images/elsa-api/video-tutorial-4.svg" alt="" class="w-full"/>
                            </div>
                        </div>
                    </div>
                    <div class="flex items-center justify-between accordion border-t-[1px] w-[93.5%] mx-3 mb-4 pt-4">
                        <div>
                            <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/vocabulary.svg" alt=""/>
                            <a class="from-[#FC2AC2] to-[#FFB84E] ga-track font-bold">Vocabulary</a>
                        </div>
                        <div>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="hidden arrow-up">
                                <path d="M16 14L12 10L8 14" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" class="arrow-down">
                                <path d="M16.3379 10.0098L12.3379 14.0123L8.33789 10.0098" stroke="#474747" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                        </div>
                    </div>
                    <div id="vocabulary" class="panel p-4 hidden">
                        <div class="flex items-center flex-col gap-y-8">
                            <img src="@/assets/images/elsa-api/upper-intermediate-score.svg" alt=""/>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-3 flex">Vocabulary Distribution</h4>
                                <p class="text-sm text-[#121131] mb-2">Using advanced Vocabulary ( B2, C1 and C2) adds colour and flair to your delivery.</p>
                                <img src="@/assets/images/elsa-api/advance-vocabulary.svg" alt="" class="w-full"/>
                            </div>
                            <div class="w-full">
                                <h4 class="text-base text-[#121131] font-bold mb-4">Suggestions for Improvement</h4>
                                <p class="text-sm text-[#121131] mb-5">Exploring high-level synonyms will help you expand your Active Vocabulary Bank.</p>
                                <img src="@/assets/images/elsa-api/video-tutorial-5.svg" alt="" class="w-full"/>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="mx-auto mt-8 demo-api">
                    <!-- Tabs -->
                    <ul id="tabs" class="inline-flex w-full font-bold text-[#333333] h-16 demo-tabs">
                        <li class="bg-white rounded-t-lg flex items-center justify-center w-1/6 mr-2">
                        <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/overall.svg" alt=""/>
                        <a id="default-tab" href="#overall" class="text-transparent bg-clip-text bg-gradient-to-b from-[#29F4FF] to-[#5258ffaf] ga-track">Overall</a>
                        </li>
                        <li class="bg-[#EFEFF4] rounded-t-lg flex items-center justify-center w-1/4 mr-2">
                        <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/pronunciation.svg" alt=""/>
                        <a href="#pronunciation" class="from-[#29F4FF] to-[#5257FF] ga-track">Pronunciation</a>
                        </li>
                        <li class="bg-[#EFEFF4] rounded-t-lg flex items-center justify-center w-1/5 mr-2">
                        <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/intonation.svg" alt=""/>
                        <a href="#intonation" class="from-[#FC2AC2] to-[#FFB84E] ga-track">Intonation</a>
                        </li>
                        <li class="bg-[#EFEFF4] rounded-t-lg flex items-center justify-center w-1/6 mr-2">
                        <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/fluency.svg" alt=""/>
                        <a href="#fluency" class="from-[#FFF35C] to-[#EF7B32] ga-track">Fluency</a>
                        </li>
                        <li class="bg-[#EFEFF4] rounded-t-lg flex items-center justify-center w-1/5 mr-2">
                        <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/grammar.svg" alt=""/>
                        <a href="#grammar" class="from-[#FF52E3] to-[#2980FF] ga-track">Grammar</a>
                        </li>
                        <li class="bg-[#EFEFF4] rounded-t-lg flex items-center justify-center w-1/5">
                        <img class="inline-block mr-1.5" src="@/assets/images/elsa-api/vocabulary.svg" alt=""/>
                        <a href="#vocabulary" class="from-[#FC2AC2] to-[#FFB84E] ga-track">Vocabulary</a>
                        </li>
                    </ul>
            <!-- Tab Contents -->
                    <div id="tab-contents" class="bg-white rounded-b-xl shadow-[0_34px_22px_10px_rgba(0,0,0,0.05)] p-6">
                        <div id="overall">
                            <div class="grid grid-cols-3 gap-5">
                                <div class="col-span-3">
                                <h3 class="text-xl leading-6 text-[#575579] font-bold">Your Overall Score</h3>
                                </div>
                                <div class="col-span-1">
                                <img src="@/assets/images/elsa-api/overall-score.svg" alt=""/>
                                </div>
                                <div class="mt-0 col-span-2 flex items-center justify-center">
                                    <div class="grid grid-cols-2 gap-2">
                                        <div class="col-span-1">
                                            <img src="@/assets/images/elsa-api/competent.svg" alt="" class="w-56"/>
                                        </div>
                                        <div class="col-span-1">
                                            <img src="@/assets/images/elsa-api/academic.svg" alt="" class="w-56"/>
                                        </div>
                                        <div class="col-span-1">
                                            <img src="@/assets/images/elsa-api/intermediate.svg" alt="" class="w-56"/>
                                        </div>
                                        <div class="col-span-1">
                                            <img src="@/assets/images/elsa-api/independent.svg" alt="" class="w-56"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="pronunciation" class="hidden">
                            <div class="grid grid-cols-3 gap-1">
                                <div class="col-span-1">
                                    <h3 class="text-xl leading-6 text-[#575579] font-bold">Your Pronunciation Highlights</h3>
                                </div>
                                <div class="col-span-2">
                                    <div class="border-b-[#33B6FF] border-b-4 m-4">
                                    </div>
                                </div>
                                <div class="col-span-1">
                                    <img src="@/assets/images/elsa-api/intermediate-score.svg" alt=""/>
                                </div>
                                <div class="mt-0 col-span-2 flex items-center justify-center">
                                    <div class="grid grid-cols-2 gap-2">
                                        <div class="col-span-1 border-l-[#19114C] border-r-2 pr-3">
                                            <h4 class="text-base text-[#121131] font-bold mb-4 flex">Areas for Improvement</h4>
                                            <img src="@/assets/images/elsa-api/skill.png" alt="" class="w-56"/>
                                        </div>
                                        <div class="col-span-1 pl-3">
                                            <h4 class="text-base text-[#121131] font-bold mb-4">Suggestions for Improvement</h4>
                                            <img src="@/assets/images/elsa-api/video-tutorial-1.png" alt="" class="w-56 mb-4"/>
                                            <img src="@/assets/images/elsa-api/video-tutorial-2.png" alt="" class="w-56"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="intonation" class="hidden">
                            <div class="grid grid-cols-3 gap-2">
                                <div class="col-span-1">
                                    <h3 class="text-xl leading-6 text-[#575579] font-bold">Your Intonation Highlights</h3>
                                </div>
                                <div class="col-span-2">
                                    <div class="bg-gradient-to-b from-[#FFB339] to-[#FF128E] m-4 h-1">
                                    </div>
                                </div>
                                <div class="col-span-1">
                                    <img src="@/assets/images/elsa-api/improvement-score.svg" alt=""/>
                                </div>
                                <div class="mt-0 col-span-2 flex items-center justify-center">
                                    <div class="grid grid-cols-2 gap-2">
                                        <div class="col-span-1 border-l-[#19114C] border-r-2 pr-9">
                                            <h4 class="text-base text-[#121131] font-bold mb-4 flex">Average Pitch Variation</h4>
                                            <img src="@/assets/images/elsa-api/little-variation.svg" alt="" class="w-40"/>
                                        </div>
                                        <div class="col-span-1 pl-9">
                                            <h4 class="text-base text-[#121131] font-bold mb-4">Volume Variation Score</h4>
                                            <img src="@/assets/images/elsa-api/natural.svg" alt="" class="w-40"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="fluency" class="hidden">
                            <div class="grid grid-cols-3 gap-2">
                                <div class="col-span-1">
                                    <h3 class="text-xl leading-6 text-[#575579] font-bold">Your Fluency Highlights</h3>
                                </div>
                                <div class="col-span-2">
                                    <div class="bg-gradient-to-r from-[#FFB339] to-[#FF128E] m-4 h-1">
                                    </div>
                                </div>
                                <div class="col-span-1">
                                    <img src="@/assets/images/elsa-api/intermediate-score.svg" alt=""/>
                                </div>
                                <div class="mt-0 col-span-2 flex items-center justify-center">
                                    <div class="grid grid-cols-2 gap-2">
                                        <div class="col-span-1 border-l-[#19114C] border-r-2 pr-3 pl-8">
                                            <h4 class="text-base text-[#121131] font-bold mb-4 flex justify-center">Average Pace</h4>
                                            <img src="@/assets/images/elsa-api/Pace.png" alt="" class="w-44"/>
                                        </div>
                                        <div class="col-span-1 pl-3">
                                            <h4 class="text-base text-[#121131] font-bold mb-2">Suggestions for Improvement</h4>
                                            <p class="text-sm text-[#121131] mb-2">Maintaining your pace between 100 wpm and 140 wpm will help you keep your audience engaged.</p>
                                            <span class="flex text-xs text-[#33B6FF] font-semibold items-center mb-3 underline"><img src="@/assets/images/elsa-api/circle-star.png" alt="" class="w-6"/> Tips and tricks to improve</span>
                                            <img src="@/assets/images/elsa-api/video-tutorial-3.png" alt="" class="w-64"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="grammar" class="hidden">
                            <div class="grid grid-cols-3 gap-2">
                                <div class="col-span-1">
                                    <h3 class="text-xl leading-6 text-[#575579] font-bold">Your Grammar Highlights</h3>
                                </div>
                                <div class="col-span-2">
                                    <div class="bg-gradient-to-b from-[#FF52E3] to-[#2980FF] m-4 h-1">
                                    </div>
                                </div>
                                <div class="col-span-1">
                                    <img src="@/assets/images/elsa-api/advanced-score.svg" alt=""/>
                                </div>
                                <div class="mt-0 col-span-2 flex items-center justify-center">
                                    <div class="grid grid-cols-2 gap-2">
                                        <div class="col-span-1 border-l-[#19114C] border-r-2 pr-3 pl-6">
                                            <h4 class="text-base text-[#121131] font-bold mb-4">Top Errors</h4>
                                            <div class="grid grid-cols-1 gap-4">
                                                <div class="col-span-1 h-9 bg-[#5856d627] flex items-center rounded-md pl-4">
                                                    Word Order - 6 mistakes
                                                </div>
                                                <div class="col-span-1 h-9 bg-[#5856d627] flex items-center rounded-md pl-4">
                                                    Verb Form - 5 mistakes
                                                </div>
                                                <div class="col-span-1 h-9 bg-[#5856d627] flex items-center rounded-md pl-4">
                                                    Article - 4 mistakes
                                                </div>
                                            </div>
                                        </div>
                                        <div class="col-span-1 pl-3">
                                            <h4 class="text-base text-[#121131] font-bold mb-2">Suggestions for Improvement</h4>
                                            <p class="text-sm text-[#121131] mb-2">Good grammar gives clarity and structure to your speech.</p>
                                            <span class="flex text-xs text-[#33B6FF] font-semibold items-center mb-3 underline" href="#0"><img src="@/assets/images/elsa-api/circle-star.png" alt="" class="w-6"/> Additional resources for Verb Form</span>
                                            <img src="@/assets/images/elsa-api/video-tutorial-4.svg" alt="" class="w-64"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="vocabulary" class="hidden">
                            <div class="grid grid-cols-3 gap-2">
                                <div class="col-span-1">
                                    <h3 class="text-xl leading-6 text-[#575579] font-bold">Your Vocabulary Highlights</h3>
                                </div>
                                <div class="col-span-2">
                                    <div class="bg-gradient-to-b from-[#FC2AC2] to-[#FFB84E] m-4 h-1">
                                    </div>
                                </div>
                                <div class="col-span-1">
                                    <img src="@/assets/images/elsa-api/upper-intermediate-score.svg" alt=""/>
                                </div>
                                <div class="mt-0 col-span-2 flex items-center justify-center">
                                    <div class="grid grid-cols-2 gap-2">
                                        <div class="col-span-1 border-l-[#19114C] border-r-2 pr-3 pl-5">
                                            <h4 class="text-base text-[#121131] font-bold mb-3 flex">Vocabulary Distribution</h4>
                                            <p class="text-sm text-[#121131] mb-2">Using advanced Vocabulary ( B2, C1 and C2) adds colour and flair to your delivery.</p>
                                            <img src="@/assets/images/elsa-api/advance-vocabulary.svg" alt="" class="w-56"/>
                                        </div>
                                        <div class="col-span-1 pl-3">
                                            <h4 class="text-base text-[#121131] font-bold mb-4">Suggestions for Improvement</h4>
                                            <p class="text-sm text-[#121131] mb-5">Exploring high-level synonyms will help you expand your Active Vocabulary Bank.</p>
                                            <img src="@/assets/images/elsa-api/video-tutorial-5.svg" alt="" class="w-64"/>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </section>
</template>

<script>
export default {
  mounted() {

    // desktop tabs
    const tabsContainer = document.querySelector("#tabs");
    const tabTogglers = tabsContainer.querySelectorAll("#tabs a");

    tabTogglers.forEach(function(toggler) {
      toggler.addEventListener("click", function(e) {
        e.preventDefault();
        const tabName = this.getAttribute("href");
        const tabContents = document.querySelector("#tab-contents");
        for (let i = 0; i < tabContents.children.length; i++) {
          tabTogglers[i].parentElement.classList.remove("bg-white");
          tabTogglers[i].parentElement.classList.add("bg-[#EFEFF4]");
          tabTogglers[i].classList.remove("text-transparent", "bg-clip-text", "bg-gradient-to-b");
          tabContents.children[i].classList.remove("hidden");
          if ("#" + tabContents.children[i].id === tabName) {
            continue;
          }
          tabContents.children[i].classList.add("hidden");
        }
        e.target.parentElement.classList.remove("bg-[#EFEFF4]");
        e.target.parentElement.classList.add('bg-white')
        e.target.classList.add('text-transparent', 'bg-clip-text', 'bg-gradient-to-b')
      });
    });

    // mobile accordion
    const accordElement = document.getElementsByClassName("accordion");
    const accordContent = document.querySelectorAll(".panel")
        
    for (let i = 0; i < accordElement.length; i++) {
      accordElement[i].addEventListener("click", function() {
        const tabsText = document.querySelector('.text-transparent')
        const text = this.querySelector(".accordion a")
        const upIcon = this.querySelector(".accordion .arrow-up")
        const downIcon = this.querySelector(".accordion .arrow-down")
        const panel = this.nextElementSibling;
        this.classList.toggle("active")
        panel.classList.toggle("hidden")
        upIcon.classList.toggle("hidden")
        downIcon.classList.toggle("hidden")
        tabsText.classList.remove('text-transparent', 'bg-clip-text', 'bg-gradient-to-b')
        if(text!==tabsText)
            text.classList.add('text-transparent', 'bg-clip-text', 'bg-gradient-to-b')
        accordContent.forEach(function(data) {
            if(data!==panel)
                data.classList.add("hidden")
        })

      });
    }
  }
}
</script>

<style lang="scss" scoped>

.api-io {
    @media (max-width: 1200px) {
        font-size: 1.25rem;
    }
}

.api-io-text {
    @media (max-width: 1200px) {
        font-size: 1.125rem;
    }
}

.demo-tabs {
    @media (max-width: 1320px) {
        font-size: 0.7rem;
    }
    img {
        @media (max-width: 1200px) {
            width: 1.875rem;
            height: 1.875rem;
        }
    }
}

.demo-api {
    @media (max-width: 768px) {
        display: none;
    }
}

.demo-api-mobile {
    @media (min-width: 769px) {
        display: none;
    }
}

</style>
