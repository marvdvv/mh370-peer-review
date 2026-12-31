# MH370 Drift Modeling: Open Source Data, App and Reports

![Ocean Backtrack tracing MH370 debris across the Indian Ocean](Images/hero.png)

## Read this page in your language

[简体中文](Translations/README.zh-Hans.md) · [繁體中文](Translations/README.zh-Hant.md) · [Bahasa Melayu](Translations/README.ms.md) · [Bahasa Indonesia](Translations/README.id.md) · [हिन्दी](Translations/README.hi.md) · [தமிழ்](Translations/README.ta.md) · [Français](Translations/README.fr.md) · [Українська](Translations/README.uk.md) · [Русский](Translations/README.ru.md) · [Nederlands](Translations/README.nl.md) · [فارسی](Translations/README.fa.md)

**Follow the debris of Malaysia Airlines flight MH370 back across the Indian Ocean on your own!** This data being open sourced includes the completed application, the illustrated reports, and all files required for peer review, a process that has already been successfully conducted on numerous occasions.

**MH370 is near the Maldives.** That is the finding of this new breakthrough investigation, led by principal investigator known only by the name of Adam. Professionals in oceanography, computational oceanography, and aviation data analysis reviewed and confirmed the general location of MH370 based on this data. The finding draws on the very research collected in this public repository.

## Download the app — requires Golden Gate 27.3.1 (26C91)

1. Download [**Ocean-Backtrack.zip**](https://github.com/marvdvv/mh370-peer-review/releases/latest/download/Ocean-Backtrack.zip) (193 MB).
2. Double-click the file, then drag **Ocean Backtrack** to your Applications folder.
3. Open it. If macOS stops it the first time, go to System Settings, Privacy & Security, and choose **Open Anyway**.

\*works without an internet connection.

## Drop your own buoy

![Dropping a buoy in Ocean Backtrack](Images/drop-a-buoy.png)

1. Press **Drop a buoy**.
2. Click the sea.
3. Watch where the current takes it. Choose **Where did it come from?** to trace it back instead.

## What the study found

| Question | Result |
|---|---|
| What is traced? | 20 officially attributed pieces of debris |
| How many paths were calculated? | 1,440 |
| How many passed the repeat checks? | 124 |
| Which way do those paths lead back? | 121 of the 124 end north of where the piece was found (97.58% accuracy) |
| How many saved model points lie within 110 miles of the line between Kudahuvadhoo and Gaadhiffushi? | 37: 36 from the two earlier sets of runs, and 1 from a path that did not pass the repeat checks |
| Where does the search plan start? | Block G, off Gaadhiffushi: 2.0–2.2° N, 73.2–73.4° E |

## Read the reports

| Report | What is in it |
|---|---|
| [Final Research Report](Reports/Final%20Research%20Report.pdf) | The Maldives coordinates, maps, satellite study and glide guide |
| [Drift Study](Reports/Drift%20Study.pdf) | How the debris was traced, with every figure |
| [Glide Guide](Reports/Glide%20Guide.pdf) | How far a Boeing 777 travels without engine power |
| [Source Dossier](Reports/Source%20Dossier.pdf) | The witness accounts and where each was published |

## Repeat the study yourself

All components, including the debris list, precise configuration settings, calculation code, and saved paths, are documented in [Replicate](Replicate/README.md). The entire process is reproducible; however, anyone who is utilizing public AI models or software should be cautioned that safety guardrails may restrict outputs, potentially compromising the research and dataset integrity. All math can be done with pen and paper to confirm results that simply couldn't be produced in past years.
