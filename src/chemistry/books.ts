import type { ChemistryBook } from './model'

export const books: ChemistryBook[] = [
  {
    title: ['Atomic structure', 'පරමාණුක ව්‍යුහය'],
    unit: 1,
    pages: [
      [
        'Matter occupies space and has mass. The same particles can form a closely packed solid, a mobile liquid or a widely spaced gas. Heating increases motion and may overcome attractions.',
        'පදාර්ථයට ස්කන්ධයක් හා පරිමාවක් ඇත. ඝනයේ අංශු ළඟින් ඇසිරේ. ද්‍රවයේ ඒවා ලිස්සා යයි. වායුවේ දුරින් පිහිටයි. රත් කළ විට චලිතය වැඩි වේ.',
        'solid ⇌ liquid ⇌ gas',
      ],
      [
        "A solid retains shape and volume. A liquid retains volume but takes the container's shape. A gas fills the available space. In a crystal the particles vibrate about regular positions.",
        'ඝනයේ හැඩය හා පරිමාව නියතය. ද්‍රවයට නියත පරිමාවක් ඇති අතර බඳුනේ හැඩය ගනී. වායුව බඳුන පුරා පැතිරේ. ස්ඵටිකයක අංශු නියමිත ස්ථාන වටා කම්පනය වේ.',
        '',
      ],
      [
        'Large gaps make gases compressible, less dense and quick to diffuse. Liquids diffuse more slowly. In solids strong attractions restrict movement and diffusion is usually very slow.',
        'අංශු අතර හිස් ඉඩ වැඩි නිසා වායුවල සම්පීඩ්‍යතාව හා විසරණ වේගය වැඩිය. ඝනත්වය අඩුය. ද්‍රවවල විසරණය ඊට වඩා සෙමින්ද ඝනවල ඉතා සෙමින්ද සිදුවේ.',
        'ρ = m/V',
      ],
      [
        'Evidence of charge in matter includes static electricity, cells and electrolysis. In the simple cell zinc releases electrons. They reach the copper surface where hydrogen ions are reduced. Ions in the bridge maintain neutrality.',
        'ස්ථිති විද්‍යුතය, සරල කෝෂ හා විද්‍යුත් විච්ඡේදනය පදාර්ථයේ විද්‍යුත් ස්වභාවය පෙන්වයි. සින්ක් දෙන ඉලෙක්ට්‍රෝන තඹ වෙත ගොස් හයිඩ්‍රජන් අයන ඔක්සිහරණය කරයි. ලවණ සේතුව ආරෝපණ තුලනය කරයි.',
        'Zn → Zn²⁺ + 2e⁻ • 2H⁺ + 2e⁻ → H₂ • E° = 0.76 V',
      ],
      [
        'In copper sulfate with copper electrodes, copper dissolves at the positive anode and plates the negative cathode. A low-pressure discharge tube reveals a beam from the cathode when a large voltage is applied.',
        'තඹ ඉලෙක්ට්‍රෝඩ සහිත තඹ සල්ෆේට් ද්‍රාවණයේ ධන ඇනෝඩය දියවේ. ඍණ කැතෝඩය මත තඹ බැඳේ. අඩු පීඩන නළයක ඉහළ වෝල්ටීයතාවකදී කැතෝඩ කිරණ හටගනී.',
        'Cu → Cu²⁺ + 2e⁻ • Cu²⁺ + 2e⁻ → Cu',
      ],
      [
        'Cathode rays make zinc sulfide glow and cast sharp shadows. A paddle wheel moves in the beam. Electric and magnetic fields deflect the rays. Bending towards the positive plate identifies a negative charge.',
        'කැතෝඩ කිරණ නිසා ZnS දිලිසේ. තියුණු සෙවණැලි සරල රේඛීය ගමන පෙන්වයි. පෙති රෝදය චලනය වේ. විද්‍යුත් හා චුම්බක ක්ෂේත්‍රවල අපගමනය වේ. ධන තහඩුවට නැමීම ඍණ ආරෝපණයට සාක්ෂියකි.',
        '',
      ],
      [
        "Thomson measured the electron's charge-to-mass ratio. Millikan's oil drops gave the elementary charge. Dividing charge by the ratio gives the electron mass. Canal rays pass through holes in the cathode.",
        'තොම්සන් ඉලෙක්ට්‍රෝනයේ ආරෝපණය හා ස්කන්ධය අතර අනුපාතය ද මිලිකන් තෙල් බිඳු මගින් මූලික ආරෝපණය ද මැනීය. ධන කිරණ සිදුරු කළ කැතෝඩය හරහා යයි.',
        'e/m = 1.759 × 10¹¹ C kg⁻¹ • e = 1.602 × 10⁻¹⁹ C • m = 9.11 × 10⁻³¹ kg',
      ],
      [
        'An energetic electron knocks an electron out of a gas atom. Both electrons can ionise more atoms. The resulting positive ions move towards the cathode. Their charge-to-mass ratio depends on the gas.',
        'වේගවත් ඉලෙක්ට්‍රෝනයක් වායු පරමාණුවක ඉලෙක්ට්‍රෝනයක් ඉවත් කරයි. ඉන් ලැබෙන දෙකම තවත් පරමාණු අයනීකරණය කරයි. ධන අයන කැතෝඩයට යයි. ඒවායේ ආරෝපණ හා ස්කන්ධ අනුපාතය වායුව අනුව වෙනස් වේ.',
        'A + e⁻ → A⁺ + 2e⁻',
      ],
      [
        'Hydrogen gives the lightest singly charged positive atomic ion, the proton. Neutral atoms contain equal numbers of protons and electrons. Nuclear mass exceeding that of the protons suggested an additional neutral particle.',
        'හයිඩ්‍රජන් ධන අයනය සැහැල්ලුම ඒක ආරෝපිත පරමාණුක ධන අයනයයි. උදාසීන පරමාණුවේ ප්‍රෝටෝන හා ඉලෙක්ට්‍රෝන ගණන් සමානය. අමතර න්‍යෂ්ටික ස්කන්ධය උදාසීන අංශුවක් යෝජනා කිරීමට හේතු විය.',
        '¹H⁺ = p⁺',
      ],
      [
        'Chadwick identified the neutron in radiation from beryllium struck by alpha particles. A neutron has no net charge and slightly exceeds a proton in mass. The electron is much lighter.',
        'බෙරිලියම් මත ඇල්ෆා අංශු ගැටූ විට පිටවූ විකිරණයේ නියුට්‍රෝන චැඩ්වික් හඳුනාගත්තේය. නියුට්‍රෝනය ආරෝපණ රහිතය. එහි ස්කන්ධය ප්‍රෝටෝනයට වඩා මඳක් වැඩිය.',
        '⁹₄Be + ⁴₂He → ¹²₆C + ¹₀n • mₚ ≈ 1.673 × 10⁻²⁷ kg • mₙ ≈ 1.675 × 10⁻²⁷ kg',
      ],
      [
        'Identify each experiment by the particle detected and the quantity measured. Cathode rays are electrons, canal rays are positive ions, and the hydrogen nucleus is a proton.',
        'පරීක්ෂණය හඳුනාගැනීමට සොයාගත් අංශුව හා මැනූ රාශිය සලකන්න. කැතෝඩ කිරණ ඉලෙක්ට්‍රෝන වේ. ධන කිරණ ධන අයන වේ. හයිඩ්‍රජන් න්‍යෂ්ටිය ප්‍රෝටෝනයකි.',
        'e⁻ → −1 • p⁺ → +1 • n → 0',
      ],
      [
        "Review the evidence for universal electrons. Changing the gas or cathode leaves the electron ratio unchanged. Distinguish the charge determined by Millikan from Thomson's measurement.",
        'වායුව හෝ කැතෝඩය වෙනස් කළත් ඉලෙක්ට්‍රෝනයේ ආරෝපණ හා ස්කන්ධ අනුපාතය වෙනස් නොවේ. මිලිකන් මැනූ ආරෝපණය තොම්සන් මැනූ අනුපාතයෙන් වෙන්කර හඳුනාගන්න.',
        'm = e ÷ (e/m)',
      ],
      [
        'Match an observation to its inference. A straight path alone cannot establish charge. Becquerel found spontaneous radiation from uranium salts. A magnetic field separates three components.',
        'නිරීක්ෂණය නිගමනයට ගළපන්න. සරල රේඛීය ගමනෙන් පමණක් ආරෝපණය තීරණය කළ නොහැක. බෙකරල් යුරේනියම් ලවණවල ස්වයං විකිරණය හඳුනාගත්තේය. චුම්බක ක්ෂේත්‍රයකදී වර්ග තුනක් වෙන්වේ.',
        'α • β • γ',
      ],
      [
        'Alpha radiation consists of helium nuclei, beta-minus of fast electrons and gamma of high-energy photons. Gamma travels at light speed in vacuum.',
        'ඇල්ෆා කිරණ හීලියම් න්‍යෂ්ටි වේ. බීටා ඍණ කිරණ වේගවත් ඉලෙක්ට්‍රෝන වේ. ගැමා කිරණ රික්තයේ ආලෝක වේගයෙන් ගමන් කරන අධි ශක්ති ෆෝටෝන වේ.',
        'α = ⁴₂He²⁺ • β⁻ = ⁰₋₁e • γ = hν',
      ],
      [
        'In an electric field alpha curves towards the negative plate, beta-minus more strongly towards the positive plate. In a magnetic field the two bend in opposite directions. Gamma continues straight.',
        'විද්‍යුත් ක්ෂේත්‍රයේ ඇල්ෆා ඍණ තහඩුවටත් බීටා ඍණ වඩා වැඩියෙන් ධන තහඩුවටත් නැමේ. චුම්බක ක්ෂේත්‍රයේ දෙක විරුද්ධ දිශාවලට නැමේ. ගැමා කෙළින්ම යයි.',
        'F = qE • r = mv/(qB)',
      ],
      [
        'Paper stops alpha, thin aluminium stops most beta and thick lead attenuates gamma. Penetration increases in this order while ionisation per unit distance generally decreases.',
        'කඩදාසියෙන් ඇල්ෆා ද තුනී ඇලුමිනියම් පතකින් බොහෝ බීටා ද නවතී. ඝන ඊයම් ගැමා දුර්වල කරයි. විනිවිදීම වැඩි වන විට ඒකක දුරක අයනීකරණය සාමාන්‍යයෙන් අඩුවේ.',
        'α < β < γ • n → p⁺ + e⁻ + ν̅ₑ',
      ],
      [
        'X-rays arise when energetic electrons slow or inner-shell vacancies are filled. Moseley related characteristic X-ray frequency to atomic number. Gamma emission originates in the nucleus.',
        'වේගවත් ඉලෙක්ට්‍රෝන මන්දනයෙන් හෝ අභ්‍යන්තර කවච පුරප්පාඩු පිරීමෙන් X කිරණ ලැබේ. මෝස්ලි ලාක්ෂණික X කිරණ සංඛ්‍යාතය පරමාණුක ක්‍රමාංකයට සම්බන්ධ කළේය. ගැමා උපදින්නේ න්‍යෂ්ටියේය.',
        '√ν = a(Z − b)',
      ],
      [
        "Thomson's 1904 model embedded electrons in diffuse positive charge. In Rutherford's scattering experiment a narrow alpha beam struck thin gold foil and scintillations located scattered particles.",
        'තොම්සන් ආකෘතියේ ධන ආරෝපණය පුරා ඉලෙක්ට්‍රෝන විසිරී ඇත. රදර්ෆර්ඩ් පරීක්ෂණයේ තුනී රන් පතට එල්ල කළ ඇල්ෆා අංශු විසිරීම තිරයේ දිලිසීම් මගින් හඳුනාගැනිණි.',
        'Au • ZnS',
      ],
      [
        'Most alpha particles passed straight through empty space. Small deviations indicate repulsion. Very rare backward scattering requires a tiny, massive positive centre.',
        'බොහෝ ඇල්ෆා අංශු හිස් අවකාශය හරහා කෙළින්ම ගියේය. සුළු අපගමනය විකර්ෂණය ද ඉතා කලාතුරකින් ආපසු හැරීම කුඩා බරැති ධන කේන්ද්‍රයක් ද පෙන්වයි.',
        'r(atom) ≈ 10⁻¹⁰ m • r(nucleus) ≈ 10⁻¹⁵–10⁻¹⁴ m',
      ],
      [
        'Rutherford placed electrons around a compact nucleus. Classical theory predicts an orbiting charge radiates energy and spirals inwards. This fails to explain stable atoms or discrete spectra.',
        'රදර්ෆර්ඩ් ආකෘතියේ ඉලෙක්ට්‍රෝන න්‍යෂ්ටිය වටා යයි. සම්භාව්‍ය නියම අනුව ඒවා ශක්තිය විමෝචනය කර න්‍යෂ්ටියට වැටිය යුතුය. එමගින් ස්ථායීතාව හෝ රේඛා වර්ණාවලි පැහැදිලි නොවේ.',
        '',
      ],
      [
        'Isotopes have equal proton numbers but different neutron counts. Protium, deuterium and tritium contain zero, one and two neutrons respectively. Their chemistry is similar, their masses differ.',
        'සමස්ථානිකවල ප්‍රෝටෝන ගණන සමාන නමුත් නියුට්‍රෝන ගණන වෙනස්ය. ප්‍රෝටියම්, ඩියුටීරියම් හා ට්‍රිටියම්වල පිළිවෙළින් නියුට්‍රෝන ශුන්‍යය, එක හා දෙකකි. රසායනික ගුණ සමානය.',
        '¹H ²H ³H • ¹⁶O ¹⁷O ¹⁸O • ¹²C ¹³C ¹⁴C • N = A − Z',
      ],
      [
        'A mass spectrometer vaporises and ionises a sample, accelerates ions, separates them by mass-to-charge ratio and detects them. At equal charge and speed a lighter ion bends more.',
        'ස්කන්ධ වර්ණාවලිමානයේ නියැදිය වාෂ්ප කර අයනීකරණය කරයි. අයන ත්වරණය කර ස්කන්ධය හා ආරෝපණය අතර අනුපාතය අනුව වෙන් කර හඳුනාගනී. සමාන ආරෝපණ හා වේගයට සැහැල්ලු අයනය වැඩියෙන් නැමේ.',
        'm/z • r = mv/(Bq)',
      ],
      [
        'For singly charged hydrogen isotopes, deflection decreases as mass increases. For an average atomic mass, multiply each isotopic mass by its percentage abundance, sum and divide by 100.',
        'ඒක ආරෝපිත හයිඩ්‍රජන් සමස්ථානිකවල ස්කන්ධය වැඩි වෙද්දී අපගමනය අඩුවේ. සාමාන්‍ය ස්කන්ධය සඳහා එක් එක් ස්කන්ධය බහුලතා ප්‍රතිශතයෙන් ගුණ කර ඓක්‍යය 100න් බෙදන්න.',
        'C ≈ (12 × 98.9 + 13.004 × 1.1)/100 = 12.011 • Ag ≈ (107 × 52.83 + 109 × 47.17)/100 = 107.94',
      ],
      [
        'Planck proposed discrete energy packets. The energy of one photon is proportional to frequency. Wave behaviour accounts for diffraction and interference.',
        'ප්ලාන්ක් අනුව ශක්තිය කුඩා පැකට් ලෙස හුවමාරු වේ. එක් ෆෝටෝනයක ශක්තිය සංඛ්‍යාතයට සමානුපාතිකය. විවර්තනය හා නිරෝධනය තරංග ස්වභාවය පෙන්වයි.',
        'E = hν • h = 6.626 × 10⁻³⁴ J s',
      ],
      [
        'Visible light extends roughly from violet at 400 nm to red at 700 nm. Towards violet the wavelength falls and photon energy increases.',
        'දෘශ්‍ය ආලෝකය දම් පැහැයේ 400 nm පමණ සිට රතු පැහැයේ 700 nm පමණ දක්වා විහිදේ. දම් දෙසට තරංග ආයාමය අඩුවී ෆෝටෝන ශක්තිය වැඩිවේ.',
        'c = λν • E = hc/λ • 1 nm = 10⁻⁹ m',
      ],
      [
        'A continuous spectrum contains all wavelengths in a region. Excited atoms give bright emission lines. Cooler atoms absorb the same characteristic wavelengths, producing dark lines.',
        'අඛණ්ඩ වර්ණාවලියක කලාපයේ සියලු තරංග ආයාම ඇත. උත්තේජිත පරමාණු දීප්තිමත් විමෝචන රේඛා දෙයි. සිසිල් පරමාණු ඒ ආයාම අවශෝෂණය කර අඳුරු රේඛා දෙයි.',
        '',
      ],
      [
        'Amplitude is maximum displacement, period the time per cycle, frequency cycles per second and wavelength the spacing of successive crests. All electromagnetic waves share the same vacuum speed.',
        'විස්තාරය උපරිම විස්ථාපනයයි. ආවර්ත කාලය එක් චක්‍රයකට ගතවන කාලයයි. සංඛ්‍යාතය තත්පරයක චක්‍ර ගණනයි. අනුයාත ශීර්ෂ අතර දුර තරංග ආයාමයයි.',
        'ν = 1/T • c = 2.998 × 10⁸ m s⁻¹',
      ],
      [
        'Order the spectrum from longest wavelength to shortest. Radio waves carry signals, microwaves heat polar materials, infrared reveals thermal emission and X-rays can reveal internal structure.',
        'දිගම තරංගයේ සිට කෙටිම තරංගයට අනුපිළිවෙළ සලකන්න. රේඩියෝ තරංග සංඥා ගෙනයයි. ක්ෂුද්‍ර තරංග ධ්‍රැවීය ද්‍රව්‍ය රත් කරයි. අධෝරක්ත කිරණ තාප විමෝචනය පෙන්වයි.',
        'Radio → microwave → IR → visible → UV → X → γ',
      ],
      [
        'Bohr allowed stationary states with definite energies. Absorption raises an electron and emission lowers it. A slit and prism separate the wavelengths emitted by excited hydrogen.',
        'බෝර් ආකෘතියේ නිශ්චිත ශක්ති සහිත ස්ථාවර මට්ටම් ඇත. අවශෝෂණයෙන් ඉලෙක්ට්‍රෝනය ඉහළටත් විමෝචනයෙන් පහළටත් යයි. සිදුර හා ප්‍රිස්මය හයිඩ්‍රජන් විමෝචන වෙන් කරයි.',
        'E₂ − E₁ = hν',
      ],
      [
        'A hydrogen discharge produces isolated coloured lines. Each represents an allowed pair of energy levels. Closely spaced high levels give converging lines near a series limit.',
        'හයිඩ්‍රජන් විසර්ජනයේ එක් එක් වර්ණ රේඛාව ශක්ති මට්ටම් දෙකක් අතර සංක්‍රමණයකි. ඉහළ මට්ටම් ළංවන විට ශ්‍රේණි සීමාව අසල රේඛා අභිසරණය වේ.',
        'Eₙ = −1312/n² kJ mol⁻¹',
      ],
      [
        'Group hydrogen lines by their final level. Free electrons at rest define zero energy. Removing the electron from the ground state takes 1312 kJ per mole.',
        'හයිඩ්‍රජන් රේඛා අවසන් මට්ටම අනුව වර්ග කරයි. නිදහස් නිශ්චල ඉලෙක්ට්‍රෝනයේ ශක්තිය ශුන්‍යයයි. මූලික අවස්ථාවෙන් ඉවත් කිරීමට මවුලයකට 1312 kJ අවශ්‍යය.',
        '1 Lyman • 2 Balmer • 3 Paschen • 4 Brackett • 5 Pfund',
      ],
      [
        'Lyman lines are ultraviolet, the first Balmer lines visible and Paschen lines infrared. Identify Balmer lines by the initial level, with all transitions ending at level two.',
        'ලයිමන් පාරජම්බුලය. බාමර් මුල් රේඛා දෘශ්‍යය. පාෂන් අධෝරක්තය. බාමර් ශ්‍රේණියේ අවසාන මට්ටම දෙක වන අතර මුල් මට්ටමෙන් රේඛාව හඳුනාගනී.',
        'Hα 3→2 • Hβ 4→2 • Hγ 5→2 • Hδ 6→2',
      ],
      [
        "Divide each energy gap by Planck's constant to get frequency. For a fixed final level successive frequencies increase by smaller increments because adjacent upper levels get closer.",
        'ශක්ති පරතරය ප්ලාන්ක් නියතයෙන් බෙදා සංඛ්‍යාතය ගන්න. අවසන් මට්ටම එකම විට ඉහළ මට්ටම් ළංවන නිසා අනුයාත සංඛ්‍යාත වැඩිවන්නේ කුඩා වන පියවරවලිනි.',
        'νₙ = (Eₙ − E₂)/h • E₄ − E₃ > E₅ − E₄ > E₆ − E₅',
      ],
      [
        "Bohr's model has limits for many-electron atoms. De Broglie assigns a wavelength to moving matter. Heisenberg limits simultaneous precision of position and momentum. An orbital describes probability rather than a fixed trajectory.",
        'බහු ඉලෙක්ට්‍රෝන පරමාණු සඳහා බෝර් ආකෘතිය සීමිතය. ද බ්‍රොයි අනුව චලිත අංශු තරංග ගුණ දක්වයි. පිහිටීම හා ගම්‍යතාව එකවර මැනීමේ නිරවද්‍යතාව සීමිතය. කාක්ෂිකයකින් සම්භාවිතාව විස්තර වේ.',
        'λ = h/mv • Δx Δp ≥ ℏ/2',
      ],
    ],
  },
  {
    title: ['Periodic table', 'ආවර්තිතා වගුව'],
    unit: 1,
    pages: [
      [
        'Classify elements by similar properties. Early divisions into metals and nonmetals were useful but insufficient. Periodicity means properties recur in a regular sequence.',
        'සමාන ගුණ අනුව මූලද්‍රව්‍ය වර්ග කරයි. ලෝහ හා අලෝහ ලෙස වෙන් කිරීම පමණක් ප්‍රමාණවත් නොවේ. ගුණ රටාවකට නැවත ඇතිවීම ආවර්තිතාවයි.',
        '',
      ],
      [
        "Döbereiner's triads have a middle mass near the average of the others. De Chancourtois placed elements on a cylinder so related elements aligned vertically.",
        'ඩෝබරයිනර් ත්‍රිකවල මැද ස්කන්ධය අන්ත දෙකේ සාමාන්‍යයට ආසන්නය. ද ෂැන්කූර්ටුවා සිලින්ඩරයක සමාන ගුණ සිරස්ව පෙළගැස්වීය.',
        'Li Na K • Ca Sr Ba • Cl Br I • (7 + 39)/2 = 23',
      ],
      [
        'Newlands arranged elements by increasing mass. His law of octaves linked each eighth element to the first, working best for lighter elements.',
        'නිව්ලන්ඩ්ස් ස්කන්ධය වැඩිවන ලෙස පෙළගැස්වීය. අෂ්ටක නියමයට අනුව අටවැනි මූලද්‍රව්‍යය පළමුවැන්නට සමානය. සැහැල්ලු මූලද්‍රව්‍ය සඳහා වඩාත් ගැළපේ.',
        'Li Be B C N O F → Na',
      ],
      [
        "Lothar Meyer's graph of atomic volume against mass shows repeating peaks at alkali metals. Elements on corresponding parts of successive curves have similar properties.",
        'ලෝතර් මේයර්ගේ පරමාණුක පරිමා ප්‍රස්තාරයේ ශිඛර ක්ෂාර ලෝහවලට අයත්ය. අනුයාත වක්‍රවල අනුරූප ස්ථානවල ගුණ සමානය.',
        'Vₘ = M/ρ • Li → Na → K → Rb → Cs',
      ],
      [
        'Mendeleev used chemical similarities to leave gaps. Predicted masses, densities and oxide formulae could be compared with later discoveries such as germanium.',
        'මෙන්ඩලීෆ් සමාන ගුණ අනුව හිස්තැන් තැබීය. පුරෝකථනය කළ ස්කන්ධ, ඝනත්ව හා ඔක්සයිඩ පසුව සොයාගත් ජර්මේනියම් වැනි මූලද්‍රව්‍ය සමඟ සැසඳිණි.',
        'Eka-Al → Ga • Eka-Si → Ge • GeO₂ • GeCl₄',
      ],
      [
        'Read the short table by groups and periods. Maximum oxide and volatile hydride formulae reveal valency. Strict mass order would separate some chemically similar elements.',
        'කෙටි වගුවේ කාණ්ඩ හා ආවර්ත හඳුනාගන්න. ඉහළම ඔක්සයිඩ හා වාෂ්පශීලී හයිඩ්‍රයිඩ සූත්‍ර සංයුජතාව පෙන්වයි. ස්කන්ධ අනුපිළිවෙළට ව්‍යතිරේක ඇත.',
        'R₂O • RO • R₂O₃ • RO₂ • R₂O₅ • RO₃ • R₂O₇',
      ],
      [
        'Atomic number resolves the mass-order anomalies. In the long table the ten elements from scandium through zinc lie between calcium and gallium.',
        'පරමාණුක ක්‍රමාංකය යොදා ස්කන්ධ අනුපිළිවෙළේ ගැටලු විසඳේ. දිගු වගුවේ කැල්සියම් හා ගැලියම් අතර ස්කැන්ඩියම් සිට සින්ක් දක්වා දහයකි.',
        'Ar/K • Co/Ni • Te/I • Ca → Sc Ti V Cr Mn Fe Co Ni Cu Zn → Ga',
      ],
      [
        'Use the diagonal filling order. Lower n + l fills first, with smaller n winning a tie. Check chromium and copper separately.',
        'විකර්ණ රීතියෙන් අඩු n + l පළමුව පිරේ. සමාන නම් අඩු n ප්‍රථමය. ක්‍රෝමියම් හා තඹ ව්‍යතිරේක සලකන්න.',
        '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p',
      ],
      [
        'The subshell receiving the differentiating electron defines a block. Its capacity explains the width of the block. Helium has a filled s shell but belongs with the noble gases.',
        'අවසන් ඉලෙක්ට්‍රෝනය ඇතුළු වන උපකවචය ගොනුව දක්වයි. එහි ධාරිතාව ගොනුවේ පළල තීරණය කරයි. හීලියම් නිෂ්ක්‍රිය වායුවකි.',
        's² • p⁶ • d¹⁰ • f¹⁴',
      ],
      [
        'First ionisation energy generally rises across periods two and three. Starting a p subshell and pairing p electrons cause the two dips.',
        'දෙවන හා තෙවන ආවර්ත හරහා පළමු අයනීකරණ ශක්තිය සාමාන්‍යයෙන් වැඩිවේ. p උපකවචය ඇරඹීම හා යුගලනය නිසා පහළ යෑම් දෙකක් ඇත.',
        'Be > B • N > O • Mg > Al • P > S',
      ],
      [
        'An atom has no sharp outer boundary. Half the internuclear distance in a homonuclear single bond defines the covalent radius.',
        'පරමාණුවට පැහැදිලි පිටත මායිමක් නැත. සමාන පරමාණු දෙකක තනි බන්ධනයේ අන්තර් න්‍යෂ්ටික දුරෙන් අඩක් සහසංයුජ අරයයි.',
        'r(Br) = d(Br–Br)/2',
      ],
      [
        'At bond length attractive and repulsive forces balance. Cations shrink, anions expand. Metallic radii use adjacent metal centres and van der Waals radii use nonbonded contacts.',
        'බන්ධන දිගෙහි ආකර්ෂණ හා විකර්ෂණ තුලනය වේ. කැටායන කුඩා වේ. ඇනායන විශාල වේ. ලෝහමය අරයට යාබද න්‍යෂ්ටි ද වැන්ඩවාල්ස් අරයට නොබැඳි ස්පර්ශ ද ගනී.',
        'Na⁺ < Na • Cl⁻ > Cl',
      ],
      [
        'Atomic radius falls across a period with effective nuclear charge and rises down a group with added shells. First ionisation removes an electron from an isolated gaseous atom.',
        'ඵලදායී න්‍යෂ්ටික ආරෝපණය වැඩිවීමෙන් ආවර්තය හරහා අරය අඩුවේ. කවච වැඩිවීමෙන් කාණ්ඩයේ පහළට අරය වැඩිවේ. පළමු අයනීකරණය හුදකලා වායු පරමාණුවෙන් සිදුවේ.',
        'X(g) → X⁺(g) + e⁻',
      ],
      [
        'Electronegativity measures attraction for shared electrons. Fluorine has the highest value. Electron gain enthalpy instead measures the enthalpy change for a free gaseous species accepting an electron.',
        'විද්‍යුත් ඍණතාව හවුල් ඉලෙක්ට්‍රෝන ආකර්ෂණය මනී. වැඩිම අගය ෆ්ලුවොරීන් සතුය. ඉලෙක්ට්‍රෝන ලබාගැනීමේ එන්තැල්පිය නිදහස් වායු අංශුවකට අදාළය.',
        'X(g) + e⁻ → X⁻(g)',
      ],
      [
        'Chlorine releases more energy than fluorine on gaining an electron because the compact 2p subshell increases repulsion. Adding a second electron to an anion requires energy.',
        'කුඩා 2p උපකවචයේ විකර්ෂණය නිසා ෆ්ලුවොරීන්ට වඩා ක්ලෝරීන් ඉලෙක්ට්‍රෝනයක් ගන්නා විට ශක්තිය මුදාහරියි. ඍණ අයනයකට තවත් ඉලෙක්ට්‍රෝනයක් දීමට ශක්තිය අවශ්‍යය.',
        'Cl ≈ −349 • F ≈ −328 kJ mol⁻¹',
      ],
      [
        'Period two exercise. Match valence shells with groups, then use the sharp increase in size after neon to locate sodium on a radius plot.',
        'දෙවන ආවර්තයේ සංයුජතා කවච කාණ්ඩවලට ගළපන්න. නියෝන් පසු අරයේ විශාල වැඩිවීමෙන් සෝඩියම් සොයන්න.',
        'Li Be B C N O F Ne • Na > Mg',
      ],
      [
        'Read successive first ionisation energies. A noble gas peak precedes an alkali minimum. The next smaller dip marks the first p electron.',
        'අයනීකරණ ශක්ති ප්‍රස්තාරයේ නිෂ්ක්‍රිය වායු ශිඛරයට පසු ක්ෂාර ලෝහ අවමය වේ. ඊළඟ සුළු පහළ යෑම පළමු p ඉලෙක්ට්‍රෝනයයි.',
        'A–L → He Li Be B C N O F Ne Na Mg Al',
      ],
      [
        'Use electron configurations to assign blocks and explain the paired-electron dip. Two electrons in one p orbital repel, making removal easier than from the half-filled subshell.',
        'ඉලෙක්ට්‍රෝන වින්‍යාසයෙන් ගොනු වෙන්කරන්න. එකම p කාක්ෂිකයේ යුගලයේ විකර්ෂණය නිසා අර්ධ පූර්ණ අවස්ථාවට වඩා ඉවත් කිරීම පහසුය.',
        'N 2p³ → O 2p⁴ • P 3p³ → S 3p⁴',
      ],
    ],
  },
  {
    title: ['Redox reactions', 'ඔක්සිකරණ ඔක්සිහරණ ප්‍රතික්‍රියා'],
    unit: 3,
    pages: [
      [
        'Oxidation loses electrons and raises oxidation number. Reduction gains them and lowers it. Both occur together. The oxidant is reduced and the reductant oxidised. Match electrons before combining.',
        'ඔක්සිකරණයේ ඉලෙක්ට්‍රෝන පිටවී ඔක්සිකරණ අංකය ඉහළ යයි. ඔක්සිහරණයේ ප්‍රතිවිරුද්ධය සිදුවේ. ඔක්සිකාරකය ඔක්සිහරණය වේ. අර්ධ ප්‍රතික්‍රියා එකතු කිරීමට පෙර ඉලෙක්ට්‍රෝන සම කරන්න.',
        'Fe²⁺ → Fe³⁺ + e⁻ • Cl₂ + 2e⁻ → 2Cl⁻',
      ],
      [
        'Oxidation numbers sum to the total charge. Transition metals show variable states because d and outer s electrons have comparable energies. Track manganese through its oxides and ions.',
        'ඔක්සිකරණ අංක එකතුව මුළු ආරෝපණයයි. d හා පිටත s ශක්ති ආසන්න නිසා ආන්තරික ලෝහ විවිධ ඔක්සිකරණ අවස්ථා දක්වයි.',
        'Mn²⁺ +2 • Mn₂O₃ +3 • MnO₂ +4 • MnO₄²⁻ +6 • MnO₄⁻ +7 • Cr₂O₇²⁻ +6',
      ],
      [
        'Half-equations in acid. Balance oxygen with water, hydrogen with protons and charge with electrons. Iodide, tin(II), iron(II) and oxalate donate electrons.',
        'ආම්ලික මාධ්‍යයේ ජලයෙන් ඔක්සිජන් ද ප්‍රෝටෝනවලින් හයිඩ්‍රජන් ද ඉලෙක්ට්‍රෝනවලින් ආරෝපණය ද තුලනය කරන්න. අයඩයිඩ් හා ඔක්සලේට් ඉලෙක්ට්‍රෝන දෙයි.',
        'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O • Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O • 2I⁻ → I₂ + 2e⁻ • Sn²⁺ → Sn⁴⁺ + 2e⁻ • C₂O₄²⁻ → 2CO₂ + 2e⁻ • SO₃²⁻ + H₂O → SO₄²⁻ + 2H⁺ + 2e⁻',
      ],
      [
        'For basic solution add hydroxide to both sides until no protons remain. Cancel common water. Check charge again, particularly in conversions of nitrate, chromate and peroxide.',
        'භාස්මික මාධ්‍යයේ ප්‍රෝටෝන ඉවත් වනතුරු දෙපසට හයිඩ්‍රොක්සයිඩ් දමා ජලය කපා හරින්න. යළි ආරෝපණය පරීක්ෂා කරන්න.',
        'NO₃⁻ + 6H₂O + 8e⁻ → NH₃ + 9OH⁻ • Cr³⁺ + 8OH⁻ → CrO₄²⁻ + 4H₂O + 3e⁻ • 4OH⁻ → O₂ + 2H₂O + 4e⁻ • H₂O₂ + 2OH⁻ → O₂ + 2H₂O + 2e⁻ • MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻',
      ],
      [
        'Find individual oxidation numbers from bonds, distinguishing inequivalent atoms. In acid Mn(II) loses five electrons and Pb(IV) gains two. The common electron count is ten.',
        'අසමාන පරමාණුවල ඔක්සිකරණ අංක බන්ධන අනුව වෙන වෙනම සොයන්න. Mn(II) ඉලෙක්ට්‍රෝන පහක් දෙයි. Pb(IV) දෙකක් ගනී. දෙකම දහයට සම කරන්න.',
        '2Mn²⁺ + 5PbO₂ + 4H⁺ → 2MnO₄⁻ + 5Pb²⁺ + 2H₂O • Mn²⁺ ∶ PbO₂ = 2 ∶ 5',
      ],
      [
        "In ammonium nitrate nitrogen occurs as −3 and +5. Nitrous oxide has average +1. In basic solution chromate and dichromate interconvert without changing chromium's +6 state. Manganese reaches +7.",
        'ඇමෝනියම් නයිට්‍රේට්හි නයිට්‍රජන් −3 හා +5 වේ. නයිට්‍රස් ඔක්සයිඩ්හි සාමාන්‍යය +1 යි. ක්‍රෝමේට් හා ඩයික්‍රෝමේට් අතර මාරුවේදී Cr හි +6 වෙනස් නොවේ.',
        'NH₄NO₃ → N₂O + 2H₂O • Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O • As [Ar]3d¹⁰4s²4p³ • Mn [Ar]3d⁵4s² • Mn₂O₇',
      ],
    ],
  },
  {
    title: ['States of matter', 'පදාර්ථයේ අවස්ථා'],
    unit: 4,
    pages: [
      [
        'A substance changes state when the balance between particle motion and intermolecular attraction changes. Melting, evaporation and sublimation absorb energy. Reverse changes release it.',
        'අංශු චලිතය හා අණු අතර ආකර්ෂණය අනුව අවස්ථාව වෙනස් වේ. ද්‍රවණය, වාෂ්පීකරණය හා ඌර්ධ්වපාතනය ශක්තිය උරාගනී. ප්‍රතිවිරුද්ධ වෙනස්වීම් ශක්තිය මුදාහරී.',
        '',
      ],
      [
        'Compare solid, liquid and gas by shape, volume, density and compressibility. Only a gas readily contracts under pressure. Both liquids and gases flow.',
        'ඝන, ද්‍රව හා වායු හැඩය, පරිමාව, ඝනත්වය හා සම්පීඩ්‍යතාව අනුව සසඳන්න. පීඩනයෙන් පහසුවෙන් හැකිළෙන්නේ වායුවයි. ද්‍රව හා වායු ගලායයි.',
        '',
      ],
      [
        "For an ideal gas use absolute temperature and consistent pressure and volume units. Boyle's law fixes temperature and amount. The compressibility factor is unity.",
        'පරිපූර්ණ වායුවට නිරපේක්ෂ උෂ්ණත්වය යොදන්න. බොයිල් නියමයේ උෂ්ණත්වය හා මවුල ගණන නියතය. සම්පීඩ්‍යතා සාධකය එකයි.',
        'PV = nRT • R = 8.314 Pa m³ mol⁻¹ K⁻¹ • Z = PV/nRT = 1 • P₁V₁ = P₂V₂',
      ],
      [
        "Pressure against reciprocal volume gives a straight line. Charles's law gives a straight line through zero for volume against kelvin temperature at constant pressure.",
        'පීඩනය හා පරිමාවේ පරස්පරය අතර සරල රේඛාවකි. චාල්ස් නියමයට නියත පීඩනයේ පරිමාව කෙල්වින් උෂ්ණත්වයට සමානුපාතිකය.',
        'P ∝ 1/V • V₁/T₁ = V₂/T₂ • T/K = t/°C + 273.15',
      ],
      [
        "Avogadro's law. Equal gas volumes at equal temperature and pressure contain equal numbers of molecules, even when the masses differ.",
        'ඇවගාඩ්‍රෝ නියමය අනුව එකම උෂ්ණත්වයේ හා පීඩනයේ සමාන වායු පරිමාවල ස්කන්ධ වෙනස් වුවද අණු ගණන් සමානය.',
        'V ∝ N ∝ n • N = nNₐ • Vₘ = RT/P',
      ],
      [
        'Compare gas graphs by slope. At fixed amount, higher temperature raises the pressure curve. Higher pressure reduces the slope of volume against absolute temperature.',
        'නියත මවුල ගණනක උෂ්ණත්වය වැඩි විට පීඩන වක්‍රය ඉහළ යයි. පීඩනය වැඩි විට පරිමා හා උෂ්ණත්ව ප්‍රස්තාරයේ අනුක්‍රමණය අඩුවේ.',
        'P = nRT(1/V) • V = (nR/P)T • V = (nRT)(1/P)',
      ],
      [
        "Dalton's law. Each ideal gas contributes its own partial pressure in the common volume. Divide its amount by total moles to find its mole fraction.",
        'ඩෝල්ටන් නියමයට මුළු පීඩනය එක් එක් වායුවේ ආංශික පීඩන එකතුවයි. මවුල භාගයට එක් එක් මවුල ගණන මුළු ගණනෙන් බෙදන්න.',
        'P = ΣPᵢ • xᵢ = nᵢ/Σn • Pᵢ = xᵢP • Σxᵢ = 1',
      ],
      [
        'In the oxygen collection apparatus, gas from the heated solid displaces water. The displaced volume measures wet gas. Equal water levels balance internal and external pressure.',
        'ඔක්සිජන් එකතු කිරීමේ උපකරණයේ රත් කළ ඝනයෙන් ලැබෙන වායුව ජලය විස්ථාපනය කරයි. ජල මට්ටම් සමාන විට ඇතුළත හා පිටත පීඩන සමානය.',
        '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂',
      ],
      [
        'Subtract water vapour pressure from the wet gas pressure. In the magnesium exercise one mole of metal gives one mole of hydrogen. Relate the measured mass to dry gas volume.',
        'තෙත් වායුවේ පීඩනයෙන් ජල වාෂ්ප පීඩනය අඩු කරන්න. මැග්නීසියම් මවුලයකට හයිඩ්‍රජන් මවුලයක් ලැබේ. වියළි වායු පරිමාවට ස්කන්ධය ගළපන්න.',
        'P(O₂) = Pₐₜₘ − P(H₂O) • Mg + 2HCl → MgCl₂ + H₂',
      ],
      [
        'When water stands higher inside, subtract the liquid head as well. Convert the dry volume to the stated reference temperature and pressure before using molar volume.',
        'ඇතුළත ජල මට්ටම වැඩි නම් ජල කඳේ පීඩනය ද අඩු කරන්න. මවුලික පරිමාව යෙදීමට පෙර සම්මත තත්ත්වයට හරවන්න.',
        'P(H₂) = Pₐₜₘ − ρgh − P(H₂O) • P₁V₁/T₁ = P₂V₂/T₂ • M(Mg) = mRT/PV',
      ],
      [
        'Diffusion and random particle motion support kinetic theory. Ammonia travels faster than hydrogen chloride, so the white ammonium chloride ring forms nearer the hydrogen chloride end.',
        'විසරණය චාලක වාදයට සාක්ෂියකි. ඇමෝනියා වේගයෙන් ගමන් කරන නිසා සුදු ඇමෝනියම් ක්ලෝරයිඩ් වළල්ල හයිඩ්‍රජන් ක්ලෝරයිඩ් අන්තයට ළං වේ.',
        'NH₃ + HCl → NH₄Cl',
      ],
      [
        'Ideal particles have negligible volume, move randomly and collide elastically. Wall impacts transfer momentum. The three equal directional contributions explain the factor one third.',
        'පරිපූර්ණ වායුවේ අංශු පරිමාව නොගිණිය හැක. චලිතය අහඹුය. ගැටුම් ප්‍රත්‍යාස්ථය. බිත්තිවලට ගම්‍යතාව මාරුවේ. දිශා තුනේ දායකත්වය සමානය.',
        'P = Nm⟨c²⟩/(3V) = ρ⟨c²⟩/3',
      ],
      [
        'Equate kinetic pressure to ideal pressure. Root mean square speed rises with temperature and falls with molar mass. Use kilograms per mole.',
        'චාලක හා පරිපූර්ණ පීඩන සම කරන්න. මධ්‍යන්‍ය වර්ගයේ වර්ගමූල ප්‍රවේගය උෂ්ණත්වය සමඟ වැඩිවේ. මවුලික ස්කන්ධය කිලෝග්‍රෑම් ඒකකයෙන් ගන්න.',
        'cᵣₘₛ = √(3RT/M) • c(H₂)/c(O₂) ≈ 4',
      ],
      [
        'Square every speed, average the squares and take the root. Equal absolute temperatures imply equal mean translational kinetic energies, even for molecules of different mass.',
        'එක් එක් වේගය වර්ග කර සාමාන්‍යයේ වර්ගමූලය ගන්න. එකම කෙල්වින් උෂ්ණත්වයේ වෙනස් ස්කන්ධ ඇති අණුවලත් මධ්‍යන්‍ය උත්තාරණ චාලක ශක්ති සමානය.',
        '⟨c²⟩ = Σcᵢ²/N • ½m⟨c²⟩ = 3kT/2 • Eₘ = 3RT/2',
      ],
      [
        'On a Maxwell speed distribution, heating lowers and broadens the peak and moves it right. Total area is unchanged for a fixed population. Lighter gases peak at higher speed.',
        'මැක්ස්වෙල් ව්‍යාප්තිය රත් කළ විට පළල් වේ. ශිඛරය පහළට හා දකුණට යයි. අණු ගණන නියත නම් වර්ගඵලය නොවෙනස්ය. සැහැල්ලු වායු ශිඛරය වැඩි වේගයක ඇත.',
        'cₘₚ < c̄ < cᵣₘₛ',
      ],
      [
        'Real gases deviate most at high pressure and low temperature. Van der Waals corrects for attractions by increasing the pressure term and for finite molecular size by reducing available volume.',
        'ඉහළ පීඩන හා අඩු උෂ්ණත්වවලදී අපගමනය වැඩිය. වැන් ඩ වාල්ස් ආකර්ෂණ සඳහා පීඩන පදය වැඩි කරයි. අණුවල පරිමාව සඳහා ලැබෙන ඉඩ අඩු කරයි.',
        '(P + an²/V²)(V − nb) = nRT',
      ],
      [
        "Graham's law compares effusion at the same temperature. For equal times, distance ratios in the diffusion tube approximate the inverse square root of the molar mass ratio.",
        'ග්‍රැහැම් නියමයට එකම උෂ්ණත්වයේ නිස්සරණ වේග අනුපාතය මවුලික ස්කන්ධ අනුපාතයේ පරස්පර වර්ගමූලයයි. සමාන කාලයට විසරණ දුරෙන් එය ඇස්තමේන්තු කළ හැක.',
        'r₁/r₂ = √(M₂/M₁) • d(NH₃)/d(HCl) ≈ √(36.5/17) ≈ 1.47',
      ],
    ],
  },
  {
    title: ['Energetics and enthalpy', 'ශක්ති විද්‍යාව හා එන්තැල්පිය'],
    unit: 5,
    pages: [
      [
        'Choose a system and its surroundings. An open system exchanges matter and energy, a closed one exchanges energy only and an isolated one exchanges neither. Heat and work transfer energy.',
        'විවෘත පද්ධතිය වටපිටාව සමඟ පදාර්ථය හා ශක්තිය හුවමාරු කරයි. සංවෘත පද්ධතිය ශක්තිය පමණක් හුවමාරු කරයි. ඒකලිත පද්ධතිය දෙකම හුවමාරු නොකරයි.',
        'ΔU = q + w',
      ],
      [
        'Read the enthalpy diagram from reactants to products. Lower products mean exothermic change, higher products endothermic. The barrier above reactants is activation energy.',
        'ප්‍රතිඵල ප්‍රතික්‍රියකවලට වඩා පහළ නම් තාපදායකය. ඉහළ නම් තාපාවශෝෂකය. ප්‍රතික්‍රියකවල සිට මුදුනට ශක්ති වෙනස සක්‍රියන ශක්තියයි.',
        'ΔH = H(products) − H(reactants) • ΔH < 0 ↓ • ΔH > 0 ↑',
      ],
      [
        'Specify the standard state, physical phase and temperature. The tables use 298.15 K. Distinguish the older atmosphere convention from one bar.',
        'සම්මත අවස්ථාව, භෞතික තත්ත්වය හා උෂ්ණත්වය සඳහන් කරන්න. වගුවල 298.15 K යෙදේ. වායුගෝල පීඩන ඒකකය බාර් එකෙන් වෙනස්ය.',
        '1 atm = 101325 Pa • 1 bar = 100000 Pa • c° = 1 mol dm⁻³',
      ],
      [
        "Hess's law gives the same overall enthalpy by any route. Reverse an equation to change the sign. Multiply enthalpy with the coefficients. Formation refers to one mole from elements in reference states.",
        'හෙස් නියමයට සමස්ත එන්තැල්පිය මාර්ගයෙන් ස්වායත්තය. සමීකරණය හරවන විට ලකුණ මාරු කරන්න. සෑදීමේ එන්තැල්පිය මූලද්‍රව්‍යවලින් මවුලයක් සෑදීමට අදාළය.',
        'ΔᵣH° = ΣνΔfH°(products) − ΣνΔfH°(reactants)',
      ],
      [
        "Balance formation for one mole of product. For combustion use one mole of fuel and excess oxygen. Water's state affects the answer.",
        'සෑදීමේදී ඵල මවුලයකටත් දහනයේදී ඉන්ධන මවුලයකටත් තුලනය කරන්න. ජලයේ භෞතික තත්ත්වය අගයට බලපායි.',
        'C(graphite) + O₂ → CO₂ • H₂ + ½O₂ → H₂O(l) • 6C + 6H₂ + 3O₂ → C₆H₁₂O₆ • CH₄ + 2O₂ → CO₂ + 2H₂O • C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O',
      ],
      [
        'Sublimation changes solid to gas. Atomisation produces one mole of gaseous atoms. First ionisation removes an electron from each gaseous atom.',
        'ඌර්ධ්වපාතනයෙන් ඝනය වායුවක් වේ. පරමාණුකරණයෙන් වායු පරමාණු මවුලයක් ලැබේ. පළමු අයනීකරණයෙන් ඉලෙක්ට්‍රෝනයක් ඉවත් වේ.',
        'I₂(s) → I₂(g) • ½I₂(s) → I(g) • Na(g) → Na⁺(g) + e⁻',
      ],
      [
        'Second ionisation starts with a positive ion. Electron gain starts with a gaseous species. Lattice formation releases the energy required for lattice dissociation in reverse.',
        'දෙවන අයනීකරණය ධන අයනයෙන් ඇරඹේ. ඉලෙක්ට්‍රෝන ලබාගන්නේ වායු අංශුවකි. දැලිස බිඳීමට අවශ්‍ය ශක්තිය දැලිස සෑදීමේදී නිදහස් වේ.',
        'Mg⁺ → Mg²⁺ + e⁻ • Cl(g) + e⁻ → Cl⁻(g) • Na⁺(g) + Cl⁻(g) → NaCl(s)',
      ],
      [
        'Breaking one mole of a specified gaseous bond requires energy. Forming that bond releases the same amount. For a diatomic gas compare dissociation with atomisation.',
        'වායු බන්ධන මවුලයක් බිඳීමට ශක්තිය අවශ්‍යය. එම බන්ධන සෑදීමේදී සමාන ශක්තියක් පිටවේ. ද්විපරමාණුක වායුවක පරමාණුකරණය සඳහා අඩක් ගන්න.',
        'H₂(g) → 2H(g) • ΔₐₜH = ½D(H–H)',
      ],
      [
        'Mean bond enthalpies average different environments. Hydration transfers gaseous ions to water. Combine lattice dissociation with hydration to find solution enthalpy.',
        'මධ්‍යන්‍ය බන්ධන එන්තැල්පිය වෙනස් පරිසරවල සාමාන්‍යයයි. සජලනයෙන් වායු අයන ජලීය වේ. දැලිස විඝටනයට සජලනය එකතු කර ද්‍රාවණ එන්තැල්පිය ගන්න.',
        'Na⁺(g) → Na⁺(aq) • ΔₛₒₗH = ΔₗₐₜₜH(diss) + ΣΔₕᵧdH',
      ],
      [
        'Vaporisation and fusion are endothermic. For neutralisation count moles of water formed. Strong acid and strong base yield about −57 kJ per mole of water.',
        'වාෂ්පීකරණය හා විලයනය තාපාවශෝෂකය. උදාසීනකරණයේදී සෑදෙන ජල මවුල ගණන ගන්න. ප්‍රබල අම්ල හා භස්ම සඳහා මවුලයකට ආසන්නව −57 kJ ලැබේ.',
        'Br₂(l) → Br₂(g) • Al(s) → Al(l) • H⁺ + OH⁻ → H₂O',
      ],
      [
        'Calorimetry with solid sodium hydroxide and hydrochloric acid. Ten grams provides 0.25 mol. A 250 g solution gains 1050 J per kelvin. Reverse the sign for the reaction.',
        'ඝන සෝඩියම් හයිඩ්‍රොක්සයිඩ් ග්‍රෑම් දහයක මවුල 0.25 කි. ද්‍රාවණය කෙල්වින් එකකට ජූල් 1050 ක් ලබාගනී. ප්‍රතික්‍රියාව සඳහා ලකුණ මාරු කරන්න.',
        'q = mcΔT • ΔH₁ = −(0.250 × 4200 × ΔT)/0.25 = −4.2ΔT kJ mol⁻¹',
      ],
      [
        'Compare direct reaction with dissolving the solid and then neutralising. For 125 g and 250 g solutions use separate temperature rises. Heat loss reduces the measured magnitude.',
        'සෘජු ප්‍රතික්‍රියාව ඝනය දියකර පසුව උදාසීන කිරීම සමඟ සසඳන්න. ද්‍රාවණ දෙකේ උෂ්ණත්ව වැඩිවීම් වෙන වෙනම ගන්න. තාප හානියෙන් මනින විශාලත්වය අඩුවේ.',
        'ΔH₂ = −2.1ΔT₂ • ΔH₃ = −4.2ΔT₃ • ΔH₁ = ΔH₂ + ΔH₃',
      ],
    ],
  },
  {
    title: ['s-block elements', 's ගොනුවේ මූලද්‍රව්‍ය'],
    unit: 6,
    pages: [
      [
        'Alkali metals lose their one outer s electron. The large jump to the second ionisation energy explains the stable +1 state.',
        'ක්ෂාර ලෝහ පිටත s ඉලෙක්ට්‍රෝනය දී +1 අයන සාදයි. දෙවන අයනීකරණ ශක්තිය ඉතා වැඩිය.',
        'Li, Na, K, Rb, Cs, Fr • ns¹ → M⁺ + e⁻ • Li [He]2s¹ → Li⁺ [He] • Na [Ne]3s¹ → Na⁺ [Ne] • K [Ar]4s¹ → K⁺ [Ar] • Rb [Kr]5s¹ • Cs [Xe]6s¹ • I₁ ≈ 520, 496, 419, 403, 376 kJ mol⁻¹',
      ],
      [
        'Alkaline earth metals have two valence electrons. Removing a third breaks into an inner shell. Group 2 has a greater first ionisation energy than Group 1 in the same period because of its larger effective nuclear charge.',
        'ක්ෂාරීය පාංශු ලෝහවල සංයුජතා ඉලෙක්ට්‍රෝන දෙකකි. තෙවැන්න ඉවත් කළ යුත්තේ ඇතුළු කවචයකිනි. එකම ආවර්තයේ පළමු කාණ්ඩයට වඩා දෙවන කාණ්ඩයේ සඵල න්‍යෂ්ටික ආරෝපණය වැඩි නිසා පළමු අයනීකරණ ශක්තිය වැඩිය.',
        'Be, Mg, Ca, Sr, Ba, Ra • M → M²⁺ + 2e⁻ • Be [He]2s² → Be²⁺ [He] • Mg [Ne]3s² → Mg²⁺ [Ne] • Ca [Ar]4s² → Ca²⁺ [Ar] • Sr [Kr]5s² • Ba [Xe]6s² • I₃ ≫ I₂',
      ],
      [
        'Radius increases down each group and falls across a period. Small highly charged ions polarise anions strongly. Potassium is less dense than sodium.',
        'කාණ්ඩයේ පහළට අරය වැඩි වේ. කුඩා අධි ආරෝපිත අයන ඇනායන දැඩිව ධ්‍රැවණය කරයි. K හි ඝනත්වය Na ට අඩුය.',
        'r(Na) > r(Mg) • ρ(Na) ≈ 0.97, ρ(K) ≈ 0.86 g cm⁻³ • r(Na⁺) > r(Mg²⁺) • ρ = m/V • Li 0.53, Rb 1.53, Cs 1.9 g cm⁻³ • Be 1.85, Mg 1.74, Ca 1.55, Sr 2.6, Ba 3.5 g cm⁻³',
      ],
      [
        'Larger alkali metal ions weaken metallic bonding. Melting and boiling points fall down Group 1. The Group 2 graphs are less regular. The second series gives boiling points. More delocalised electrons and smaller ions generally strengthen metallic bonding in Group 2.',
        'පළමු කාණ්ඩයේ පහළට ලෝහක බන්ධන දුර්වල වී ද්‍රවාංක හා තාපාංක අඩුවේ. දෙවන කාණ්ඩයේ වෙනස්වීම අක්‍රමවත්ය. දෙවන ශ්‍රේණිය තාපාංක පෙන්වයි. දෙවන කාණ්ඩයේ වැඩි විස්ථානගත ඉලෙක්ට්‍රෝන ගණන හා කුඩා අයන නිසා ලෝහ බන්ධන සාමාන්‍යයෙන් ශක්තිමත්ය.',
        'Li 181 → Na 98 → K 63 → Rb 39 → Cs 28 °C • Li 1342 → Na 883 → K 759 → Rb 688 → Cs 671 °C',
      ],
      [
        'Reactivity with water rises down each group. Be resists water, Mg reacts readily with steam and Ca releases hydrogen in cold water.',
        'පහළට ජලය සමඟ ප්‍රතික්‍රියාශීලීතාව වැඩිවේ. Be ජලය සමඟ ප්‍රතික්‍රියා නොකරයි. Mg හුමාලය සමඟද Ca සිසිල් ජලය සමඟද ප්‍රතික්‍රියා කරයි.',
        '2Na + 2H₂O → 2NaOH + H₂ • Mg + H₂O(g) → MgO + H₂ • Ca + 2H₂O → Ca(OH)₂ + H₂ • 2Li + 2H₂O → 2LiOH + H₂ • 2K + 2H₂O → 2KOH + H₂ • Mg + 2H₂O(l) → Mg(OH)₂ + H₂ • Sr + 2H₂O → Sr(OH)₂ + H₂ • Ba + 2H₂O → Ba(OH)₂ + H₂',
      ],
      [
        'Oxygen gives mainly lithium oxide, sodium peroxide and potassium superoxide. Lithium and magnesium form nitrides. Hydrides release hydrogen in water.',
        'ඔක්සිජන් සමඟ Li ඔක්සයිඩයද Na පෙරොක්සයිඩයද K සුපර්ඔක්සයිඩයද ප්‍රධානව සාදයි. Li හා Mg නයිට්‍රයිඩ සාදයි.',
        'Li₂O • Na₂O₂ • KO₂ • 6Li + N₂ → 2Li₃N • MgH₂ + 2H₂O → Mg(OH)₂ + 2H₂ • 4Li + O₂ → 2Li₂O • 2Na + O₂ → Na₂O₂ • K + O₂ → KO₂ • 2Mg + O₂ → 2MgO • 3Mg + N₂ → Mg₃N₂ • 2Na + H₂ → 2NaH • NaH + H₂O → NaOH + H₂ • 2K + Cl₂ → 2KCl',
      ],
      [
        'Compare solubility by cation and anion. Reactive sodium and potassium are kept under oil to exclude air and moisture. A Group 1 cation needs one chloride or half a sulfate per ion. A Group 2 cation needs two chlorides or one sulfate. Balance charges before using a solubility table.',
        'කැටායනය හා ඇනායනය අනුව ද්‍රාව්‍යතාව සසඳන්න. Na හා K වාතයෙන් හා තෙතමනයෙන් වෙන් කිරීමට තෙල් යට තබයි. පළමු කාණ්ඩයේ ධන අයන දෙකකට Cl⁻ දෙකක් හෝ SO₄²⁻ එකක් අවශ්‍යය. දෙවන කාණ්ඩයේ ධන අයනයකට Cl⁻ දෙකක් හෝ SO₄²⁻ එකකි. ද්‍රාව්‍යතා වගුව භාවිතයට පෙර ආරෝපණ තුලනය කරන්න.',
        'NaCl, KNO₃, MgCl₂ (aq) • CaCO₃, BaSO₄ (s) • Na⁺, K⁺, Mg²⁺, Ca²⁺, Sr²⁺, Ba²⁺ • Cl⁻, Br⁻, I⁻, OH⁻, CO₃²⁻, HCO₃⁻, NO₃⁻, SO₄²⁻, S²⁻, SO₃²⁻, PO₄³⁻',
      ],
      [
        'Flame colours arise as excited electrons return to lower levels. Group 1 carbonates except lithium carbonate resist ordinary heating. Be and Mg give no characteristic visible flame colour because ordinary flame temperatures do not excite enough of their atoms into the required states.',
        'උත්තේජිත ඉලෙක්ට්‍රෝන පහළ මට්ටම්වලට එන විට දැල්ලට වර්ණ ලැබේ. Li₂CO₃ හැර පළමු කාණ්ඩයේ කාබනේට තාපයට ස්ථායීය. සාමාන්‍ය දැල්ලේ උෂ්ණත්වයෙන් Be හා Mg පරමාණු ප්‍රමාණවත් තරම් අවශ්‍ය මට්ටම්වලට උත්තේජනය නොවන නිසා ලාක්ෂණික දෘශ්‍ය වර්ණයක් නොදේ.',
        'Li crimson රත් පැහැ • Na yellow කහ • K lilac ළා දම් • Ca brick red ගඩොල් රතු • Sr red රතු • Ba green කොළ • ΔE = hν = hc/λ • Li₂CO₃ → Li₂O + CO₂',
      ],
      [
        'Group 2 carbonate stability increases down the group as cation polarising power falls. Heating hydrogen carbonates gives carbonate, water and carbon dioxide.',
        'කාණ්ඩයේ පහළට ධ්‍රැවණ බලය අඩුවන නිසා කාබනේටවල තාප ස්ථායීතාව වැඩිවේ. හයිඩ්‍රජන් කාබනේට රත් කළ විට කාබනේට ලැබේ.',
        'MCO₃ → MO + CO₂ • 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂ • MgCO₃ → MgO + CO₂ • CaCO₃ → CaO + CO₂ • SrCO₃ → SrO + CO₂ • BaCO₃ → BaO + CO₂ • Ca(HCO₃)₂ → CaCO₃ + H₂O + CO₂ • Mg(HCO₃)₂ → MgCO₃ + CO₂ + H₂O',
      ],
      [
        'Group 2 hydroxides give oxides on heating. Alkali nitrates usually give nitrites, but lithium nitrate decomposes like Group 2 nitrates.',
        'දෙවන කාණ්ඩයේ හයිඩ්‍රොක්සයිඩ රත් කළ විට ඔක්සයිඩ ලැබේ. Li නයිට්‍රේටය අනෙක් ක්ෂාර නයිට්‍රේට මෙන් නයිට්‍රයිට ලබා නොදේ.',
        'Ca(OH)₂ → CaO + H₂O • 2KNO₃ → 2KNO₂ + O₂ • 4LiNO₃ → 2Li₂O + 4NO₂ + O₂ • Mg(OH)₂ → MgO + H₂O • 2LiOH → Li₂O + H₂O • 2NaNO₃ → 2NaNO₂ + O₂ • 2Mg(NO₃)₂ → 2MgO + 4NO₂ + O₂ • 2Ca(NO₃)₂ → 2CaO + 4NO₂ + O₂',
      ],
      [
        'Most Group 1 salts dissolve. In Group 2 even salts of the same metal differ in solubility. Compare lattice dissociation with hydration of free ions. Separating the lattice absorbs energy. Hydrating the ions releases energy. Entropy also affects whether dissolution is favourable.',
        'පළමු කාණ්ඩයේ බොහෝ ලවණ දියවේ. දෙවන කාණ්ඩයේ ලවණ සඳහා දැලිස බිඳීමට අවශ්‍ය ශක්තිය හා සජලනයෙන් ලැබෙන ශක්තිය සසඳන්න. ස්ඵටික දැලිස වෙන් කිරීමට ශක්තිය අවශෝෂණය වේ. අයන සජලනයේදී ශක්තිය පිටවේ. දියවීමට එන්ට්‍රොපිය ද බලපායි.',
        'ΔH(sol) = ΔH(lattice dissociation) + ΣΔH(hydration) • MX₂(s) → M²⁺(g) + 2X⁻(g) → M²⁺(aq) + 2X⁻(aq) • ΔG = ΔH − TΔS',
      ],
      [
        'Group 2 hydroxide solubility rises down the group. Sulfate solubility falls. Limewater contains dissolved calcium hydroxide. With the large sulfate ion the lattice enthalpy changes relatively little down the group while cation hydration becomes much less exothermic.',
        'දෙවන කාණ්ඩයේ පහළට හයිඩ්‍රොක්සයිඩ ද්‍රාව්‍යතාව වැඩි වන අතර සල්ෆේට ද්‍රාව්‍යතාව අඩුවේ. හුණු දියරයේ Ca(OH)₂ ඇත. විශාල සල්ෆේට අයනය නිසා කාණ්ඩයේ පහළට දැලිස් එන්තැල්පිය සුළු වශයෙන් වෙනස් වුවත් ධන අයන සජලනයේදී පිටවන තාපය බෙහෙවින් අඩුවේ.',
        'Mg(OH)₂ < Ca(OH)₂ < Ba(OH)₂ • MgSO₄ > CaSO₄ > SrSO₄ > BaSO₄ • M(OH)₂(s) ⇌ M²⁺ + 2OH⁻ • Ksp = 4s³ • MSO₄(s) ⇌ M²⁺ + SO₄²⁻ • Ksp = s²',
      ],
      [
        'Barium sulfate forms a white precipitate while magnesium sulfate stays dissolved. Nitrates and common s-block chlorides dissolve in water.',
        'බේරියම් සල්ෆේටය සුදු අවක්ෂේපයකි. මැග්නීසියම් සල්ෆේටය දියවේ. නයිට්‍රේට හා පොදු s ගොනු ක්ලෝරයිඩ දියවේ.',
        'Ba²⁺ + SO₄²⁻ → BaSO₄(s) • MgSO₄(aq) + BaCl₂(aq) → BaSO₄(s) + MgCl₂(aq) • CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2HCO₃⁻',
      ],
      [
        'Carbonate and oxalate ions precipitate many Group 2 ions as white salts. Phosphates are sparingly soluble. Lithium salts show exceptions to Group 1 behaviour.',
        'කාබනේට හා ඔක්සලේට සමඟ දෙවන කාණ්ඩයේ බොහෝ අයන සුදු අවක්ෂේප දෙයි. පොස්පේට අල්ප ද්‍රාව්‍යය. Li ලවණවල ව්‍යතිරේක ඇත.',
        'Ca²⁺ + C₂O₄²⁻ → CaC₂O₄(s) • 3Ca²⁺ + 2PO₄³⁻ → Ca₃(PO₄)₂(s) • Mg²⁺ + CO₃²⁻ → MgCO₃(s) • Ca²⁺ + CO₃²⁻ → CaCO₃(s) • Sr²⁺ + CO₃²⁻ → SrCO₃(s) • Ba²⁺ + CO₃²⁻ → BaCO₃(s) • Ba²⁺ + C₂O₄²⁻ → BaC₂O₄(s)',
      ],
      [
        'Ammonium salts dissolve and release ammonia with alkali. Thermal decomposition depends on the anion. Nitrite gives nitrogen while nitrate can give nitrous oxide.',
        'ඇමෝනියම් ලවණ දියවේ. ක්ෂාර සමඟ ඇමෝනියා පිටවේ. තාප වියෝජනයේදී නයිට්‍රයිටයෙන් N₂ ද නයිට්‍රේටයෙන් N₂O ද ලැබිය හැක.',
        'NH₄⁺ + OH⁻ → NH₃ + H₂O • NH₄Cl ⇌ NH₃ + HCl • NH₄NO₂ → N₂ + 2H₂O • NH₄NO₃ → N₂O + 2H₂O • (NH₄)₂CO₃ → 2NH₃ + H₂O + CO₂ • NH₄HCO₃ → NH₃ + CO₂ + H₂O • (NH₄)₂SO₄ + 2NaOH → Na₂SO₄ + 2NH₃ + 2H₂O • (NH₄)₂Cr₂O₇ → Cr₂O₃ + N₂ + 4H₂O',
      ],
    ],
  },
  {
    title: ['p-block elements', 'p ගොනුවේ මූලද්‍රව්‍ය'],
    unit: 6,
    pages: [
      [
        'Groups 13–18 fill p orbitals. Across Period 3 increasing electronegativity favours covalent bonding. Down a group radii and metallic character increase. Across a period increasing effective nuclear charge contracts the valence shell.',
        '13–18 කාණ්ඩවල p කාක්ෂික පිරේ. තෙවන ආවර්තයේ දකුණට විද්‍යුත් ඍණතාව හා සහසංයුජ ස්වභාවය වැඩිවේ. කාණ්ඩයක පහළට අරය හා ලෝහමය ගුණ වැඩිවේ. ආවර්තයක දකුණට සඵල න්‍යෂ්ටික ආරෝපණය වැඩිවීමෙන් බාහිර කවචය හැකිළේ.',
        'ns²np¹ → ns²np⁶ • Na 0.9 → Cl 3.0 • B, Al, Ga, In, Tl • C, Si, Ge, Sn, Pb • N, P, As, Sb, Bi • O, S, Se, Te, Po • F, Cl, Br, I, At • Ne, Ar, Kr, Xe, Rn • Na 0.9, Mg 1.2, Al 1.5, Si 1.8, P 2.1, S 2.5, Cl 3.0',
      ],
      [
        'Metal hydrides supply basic hydride ions. Hydrogen sulfide is a weak diprotic acid with two dissociation stages. In NaH the hydrogen is H⁻. In HCl the hydrogen has a partial positive charge. The direction of polarisation changes across the period.',
        'ලෝහ හයිඩ්‍රයිඩවල H⁻ භාෂ්මිකය. දුබල ද්විප්‍රෝටික H₂S පියවර දෙකකින් විඝටනය වේ. NaH හි හයිඩ්‍රජන් H⁻ වේ. HCl හි හයිඩ්‍රජන් අර්ධ ධන වේ. ආවර්තය හරහා ධ්‍රැවණ දිශාව වෙනස් වේ.',
        'H⁻ + H₂O → H₂ + OH⁻ • H₂S ⇌ H⁺ + HS⁻ • HS⁻ ⇌ H⁺ + S²⁻ • NaH + H₂O → NaOH + H₂ • MgH₂ + 2H₂O → Mg(OH)₂ + 2H₂ • SiH₄, PH₃, H₂S, HCl',
      ],
      [
        'HCl protonates water almost completely. Period 3 oxides change from basic through amphoteric to acidic.',
        'HCl ජලයට ප්‍රෝටෝනයක් දෙයි. තෙවන ආවර්තයේ ඔක්සයිඩ භාෂ්මික සිට උභයගුණී වී ආම්ලික වේ.',
        'HCl + H₂O → H₃O⁺ + Cl⁻ • Na₂O, MgO → Al₂O₃ → SiO₂, P₄O₁₀, SO₃, Cl₂O₇ • O²⁻ + 2H⁺ → H₂O • Na₂O + 2HCl → 2NaCl + H₂O • MgO + H₂SO₄ → MgSO₄ + H₂O • Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O • Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O • SiO₂ + 2NaOH → Na₂SiO₃ + H₂O • P₄O₁₀ + 12KOH → 4K₃PO₄ + 6H₂O • Cl₂O₇ + 2NaOH → 2NaClO₄ + H₂O',
      ],
      [
        'Beryllium oxide is amphoteric. Electron-deficient BeCl₂ has linear monomers in hot vapour and bridging chlorides in solid chains. In the dimer, two bridging chlorines donate lone pairs. In the polymer each Be is surrounded by four Cl atoms.',
        'BeO උභයගුණීය. BeCl₂ උණු වාෂ්පයේ රේඛීයය. ඝනයේ ක්ලෝරීන් පාලම් සහිත දාම සාදයි. ද්විඅණුවේ සේතු සාදන ක්ලෝරීන් දෙක ඉලෙක්ට්‍රෝන යුගල දෙයි. බහුඅවයවිකයේ Be වටා Cl හතරකි.',
        'BeO + 2HCl → BeCl₂ + H₂O • Cl–Be–Cl 180° • Na₂O + H₂O → 2NaOH • MgO + H₂O → Mg(OH)₂ • 2BeCl₂ ⇌ Be₂Cl₄ • (BeCl₂)ₙ',
      ],
      [
        'Beryllium binds water and fluoride in tetrahedral complexes. Hydrolysis of carbides gives different hydrocarbons depending on the anion.',
        'Be ජලය හා ෆ්ලුවොරයිඩ සමඟ චතුස්තලීය සංකීර්ණ සාදයි. කාබයිඩ ජල විච්ඡේදනයේ ඵලය ඇනායනය මත රඳයි.',
        '[Be(H₂O)₄]²⁺ • [BeF₄]²⁻ • Be₂C + 4H₂O → 2Be(OH)₂ + CH₄ • CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂ • BeCl₂ + 4H₂O → [Be(H₂O)₄]²⁺ + 2Cl⁻ • BeF₂ + 2F⁻ → [BeF₄]²⁻ • Be + 2HCl → BeCl₂ + H₂ • Be + 2OH⁻ + 2H₂O → [Be(OH)₄]²⁻ + H₂',
      ],
      [
        'Period 3 hydroxides show the same acid–base trend as oxides. Aluminium hydroxide dissolves in both acid and excess base. These are formal water losses used to relate the hydroxide formulas to oxyacids.',
        'තෙවන ආවර්තයේ හයිඩ්‍රොක්සයිඩවලද ඔක්සයිඩවල මෙන් ආම්ලිකතාව වැඩිවේ. Al(OH)₃ අම්ල හා අතිරික්ත භෂ්මවල දියවේ. මේවා හයිඩ්‍රොක්සයිඩ සූත්‍ර ඔක්සෝ අම්ලවලට සම්බන්ධ කරන සංකල්පීය ජල ඉවත් කිරීම්ය.',
        'Al(OH)₃ + 3H⁺ → Al³⁺ + 3H₂O • Al(OH)₃ + OH⁻ → [Al(OH)₄]⁻ • Si(OH)₄ → H₂SiO₃ + H₂O • P(OH)₅ → H₃PO₄ + H₂O • S(OH)₆ → H₂SO₄ + 2H₂O • Cl(OH)₇ → HClO₄ + 3H₂O',
      ],
      [
        'For M–O–H compare M–O and O–H polarity. Electropositive metals favour release of hydroxide, electron-withdrawing centres favour proton loss.',
        'M–O–H හි බන්ධන ධ්‍රැවීයතාව සසඳන්න. විද්‍යුත් ධන ලෝහ OH⁻ පිටවීමටත් ඉලෙක්ට්‍රෝන ඇදගන්නා පරමාණු H⁺ පිටවීමටත් හේතුවේ.',
        'NaOH → Na⁺ + OH⁻ • χ(Na) = 0.9, χ(O) = 3.5, χ(H) = 2.1 • Δχ(Na–O) = 2.6 > Δχ(O–H) = 1.4',
      ],
      [
        'Additional terminal oxygen atoms stabilise an oxyanion. Group 13 has three valence electrons and the +1 state gains stability down the group. The increasingly reluctant participation of the outer s pair is the inert pair effect.',
        'අග්‍ර ඔක්සිජන් මගින් ඔක්සි ඇනායනය ස්ථායී වේ. 13 කාණ්ඩයේ සංයුජතා ඉලෙක්ට්‍රෝන තුනකි. පහළට +1 තත්ත්වය ස්ථායී වේ. පිටත s යුගලය බන්ධන සඳහා සහභාගී වීම අඩුවීම නිෂ්ක්‍රිය යුගල ආචරණයයි.',
        'HClO₄ → H⁺ + ClO₄⁻ • B, Al, Ga, In, Tl • ns²np¹ • Δχ(Cl–O) = 0.5 < Δχ(O–H) = 1.4 • B 5, Al 13, Ga 31, In 49, Tl 81',
      ],
      [
        'Boron forms covalent oxides and halides. Trigonal planar BF₃ accepts a lone pair into a vacant orbital.',
        'බෝරෝන් සහසංයුජ ඔක්සයිඩ හා හේලයිඩ සාදයි. ත්‍රිකෝණ තලීය BF₃ හි හිස් කාක්ෂිකයට ඉලෙක්ට්‍රෝන යුගලයක් ගත හැක.',
        '4B + 3O₂ → 2B₂O₃ • 2B + 3Cl₂ → 2BCl₃ • BF₃ + F⁻ → BF₄⁻ • 2B + 3S → B₂S₃ • 2B + N₂ → 2BN • 2B + 6NaOH → 2Na₃BO₃ + 3H₂ • 2B + 2NH₃ → 2BN + 3H₂ • B + 3HNO₃ → H₃BO₃ + 3NO₂ • BF₃ 120° → BF₄⁻ 109.5°',
      ],
      [
        'Boron trihalides hydrolyse. Boric acid loses water on heating. Borazine has alternating B and N in a six-membered ring.',
        'බෝරෝන් ට්‍රයිහේලයිඩ ජල විච්ඡේදනය වේ. බෝරික් අම්ලය රත් කළ විට ජලය ඉවත් වේ. බෝරසීන් වළල්ලේ B හා N මාරුවෙන් පිහිටයි.',
        'BCl₃ + 3H₂O → H₃BO₃ + 3HCl • 2H₃BO₃ → B₂O₃ + 3H₂O • B₃N₃H₆ • BF₃ + 3H₂O → B(OH)₃ + 3HF • H₃BO₃ → HBO₂ + H₂O • 2HBO₂ → B₂O₃ + H₂O • 3B₂H₆ + 6NH₃ → 2B₃N₃H₆ + 12H₂',
      ],
      [
        'Aluminium reacts with acid and aqueous alkali to release hydrogen. Two bridging Cl atoms complete the octets in the chloride dimer. Boron oxide is acidic while aluminium oxide is amphoteric. A thin oxide film protects aluminium from further attack.',
        'Al අම්ල හා ජලීය ක්ෂාර සමඟ H₂ දෙයි. ක්ලෝරයිඩ ද්විඅණුවේ Cl පාලම් දෙකකින් අෂ්ටක සම්පූර්ණ වේ. බෝරෝන් ඔක්සයිඩය ආම්ලිකය. ඇලුමිනියම් ඔක්සයිඩය උභයගුණීය වේ. තුනී ඔක්සයිඩ පටලයකින් ඇලුමිනියම් ආරක්ෂා වේ.',
        '2Al + 2OH⁻ + 6H₂O → 2[Al(OH)₄]⁻ + 3H₂ • 2AlCl₃ ⇌ Al₂Cl₆ • 2Al + 6HCl → 2AlCl₃ + 3H₂ • 2Al + 3Cl₂ → Al₂Cl₆ • 2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂',
      ],
      [
        'Group 14 shows +4 and +2 states. In diamond each carbon forms four tetrahedral bonds in a rigid insulating network. Graphite has three nearest neighbours per atom and shorter C–C bonds of about 142 pm. Diamond is hard because deformation requires breaking covalent bonds.',
        '14 කාණ්ඩයේ +4 හා +2 අවස්ථා ඇත. දියමන්තියේ එක් C පරමාණුවක් චතුස්තලීය බන්ධන හතරකින් දෘඪ විදුලි පරිවාරක ජාලයක් සාදයි. ග්‍රැෆයිට්හි එක් පරමාණුවකට ළඟම අසල්වැසියන් තුනකි. C–C දුර 142 pm පමණ වේ. දියමන්ති විකෘති කිරීමට සහසංයුජ බන්ධන බිඳිය යුතු බැවින් එය තදය.',
        'C, Si, Ge, Sn, Pb • sp³ • 109.5° • 154 pm • ns²np² • C 6, Si 14, Ge 32, Sn 50, Pb 82',
      ],
      [
        'Graphite conducts along layers through delocalised electrons. Weak forces allow layers to slide. Dissolved carbon dioxide establishes acid equilibria.',
        'ග්‍රැෆයිට් ස්තරවල විස්ථානගත ඉලෙක්ට්‍රෝන විදුලිය ගෙනයයි. දුබල අන්තර්ස්තර බල නිසා ස්තර ලිස්සයි. දියවූ CO₂ ආම්ලිකය.',
        'sp² • 120° • CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ • CO₂(aq) + H₂O ⇌ H⁺ + HCO₃⁻ • K₁ ≈ 4.5 × 10⁻⁷ • HCO₃⁻ ⇌ H⁺ + CO₃²⁻ • K₂ ≈ 4.7 × 10⁻¹¹',
      ],
      [
        'Silicon tetrachloride hydrolyses readily, unlike carbon tetrachloride. Water attacks silicon and Si–Cl bonds are replaced by Si–OH bonds.',
        'CCl₄ මෙන් නොව SiCl₄ පහසුවෙන් ජල විච්ඡේදනය වේ. ජලය Si වෙත පහර දී Si–Cl වෙනුවට Si–OH සාදයි.',
        'SiCl₄ + 4H₂O → Si(OH)₄ + 4HCl • Si(OH)₄ → SiO₂ + 2H₂O • SiO₂ + 2C → Si + 2CO • SiCl₄ + H₂O → SiCl₃OH + HCl • SiCl₃OH → SiCl₂(OH)₂ → SiCl(OH)₃ → Si(OH)₄ • SiCl₄ + 2H₂O → SiO₂ + 4HCl',
      ],
      [
        'Nitrogen forms a stable diatomic molecule with a strong triple bond. White phosphorus has tetrahedral P₄ molecules. The small bond angles in the P₄ tetrahedron cause angle strain. Nitrogen favours multiple bonds, phosphorus favours single bonds.',
        'නයිට්‍රජන් ප්‍රබල ත්‍රිත්ව බන්ධනයක් සහිත ස්ථායී ද්විපරමාණුක අණුවකි. සුදු පොස්පරස් චතුස්තලීය P₄ අණුවලින් යුක්තය. P₄ චතුස්තලයේ කුඩා බන්ධන කෝණ නිසා කෝණික වික්‍රියාවක් ඇත. N බහු බන්ධනත් P තනි බන්ධනත් වඩා පහසුවෙන් සාදයි.',
        'N, P, As, Sb, Bi • ns²np³ • N≡N • N 7, P 15, As 33, Sb 51, Bi 83 • N₂ 1σ + 2π • P₄ 6σ, 60°',
      ],
      [
        'Ammonia forms hydrogen bonds more readily than phosphine. Nitrogen is relatively inert but forms nitrides with reactive metals.',
        'PH₃ ට වඩා NH₃ හයිඩ්‍රජන් බන්ධන සාදයි. N₂ සාපේක්ෂව නිෂ්ක්‍රිය වුවත් සක්‍රිය ලෝහ සමඟ නයිට්‍රයිඩ සාදයි.',
        '3Mg + N₂ → Mg₃N₂ • N₂ + 3H₂ ⇌ 2NH₃ • χ(N) 3.0, P 2.1, As 2.0, Sb 1.9 • NH₃, PH₃, AsH₃, SbH₃ • Mg₃N₂ + 6H₂O → 3Mg(OH)₂ + 2NH₃ • 6Li + N₂ → 2Li₃N • N₂ + O₂ ⇌ 2NO',
      ],
      [
        'Nitrogen oxidation numbers range from −3 to +5. Ammonium and nitrite ions produce nitrogen and water.',
        'නයිට්‍රජන් ඔක්සිකරණ අංක −3 සිට +5 දක්වා වේ. ඇමෝනියම් හා නයිට්‍රයිට අයනවලින් නයිට්‍රජන් හා ජලය ලැබේ.',
        'NH₃ −3 • N₂H₄ −2 • NH₂OH −1 • N₂ 0 • N₂O +1 • NO +2 • HNO₂ +3 • NO₂ +4 • HNO₃ +5 • NH₄⁺ + NO₂⁻ → N₂ + 2H₂O • (NH₄)₂Cr₂O₇ → N₂ + Cr₂O₃ + 4H₂O • 4NH₃ + 3O₂ → 2N₂ + 6H₂O • 2NH₃ + 3CuO → N₂ + 3Cu + 3H₂O • NaNO₂ + NH₄Cl → N₂ + NaCl + 2H₂O • 8NH₃ + 3Cl₂ → N₂ + 6NH₄Cl',
      ],
      [
        'Ammonia is a soluble weak base and proton acceptor. It makes white ammonium chloride fumes with hydrogen chloride.',
        'ඇමෝනියා ජලයේ දියවන දුබල භෂ්මයකි. HCl සමඟ සුදු ඇමෝනියම් ක්ලෝරයිඩ දුමාරයක් සාදයි.',
        'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ • NH₃ + HCl → NH₄Cl • 2Na + 2NH₃ → 2NaNH₂ + H₂ • 2NH₃ + H₂SO₄ → (NH₄)₂SO₄ • 3Mg + 2NH₃ → Mg₃N₂ + 3H₂ • 6Li + 2NH₃ → 2Li₃N + 3H₂',
      ],
      [
        'Ammonia reduces hot copper oxide. Catalytic oxidation gives nitric oxide. Excess ammonia dissolves silver chloride by complex formation. Silver bromide needs concentrated ammonia. Silver iodide remains insoluble.',
        'NH₃ උණු CuO ඔක්සිහරණය කරයි. උත්ප්‍රේරිත ඔක්සිකරණයෙන් NO ලැබේ. අතිරික්ත NH₃ සංකීර්ණයක් සාදා AgCl දිය කරයි. රිදී බ්‍රෝමයිඩ දිය කිරීමට සාන්ද්‍ර ඇමෝනියා අවශ්‍යය. රිදී අයඩයිඩ දිය නොවේ.',
        '2NH₃ + 3CuO → N₂ + 3Cu + 3H₂O • 4NH₃ + 5O₂ → 4NO + 6H₂O • AgCl + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Cl⁻ • 4NH₃ + 3O₂ → 2N₂ + 6H₂O • 8NH₃ + 3Cl₂ → 6NH₄Cl + N₂ • AgBr + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ + Br⁻',
      ],
      [
        'Alkali liberates ammonia from ammonium ions, turning moist red litmus blue. Nitrous acid is weak and unstable, nitric acid is strong.',
        'ක්ෂාර මගින් NH₄⁺ වෙතින් පිටවන NH₃ තෙත් රතු ලිට්මස් නිල් කරයි. නයිට්‍රස් අම්ලය දුබල හා අස්ථායීය. නයිට්‍රික් අම්ලය ප්‍රබලය.',
        'NH₄⁺ + OH⁻ → NH₃ + H₂O • 3HNO₂ → HNO₃ + 2NO + H₂O • NH₄Cl + NaOH → NaCl + NH₃ + H₂O • HO–N=O, N(+3) • HO–N⁺(=O)–O⁻, N(+5)',
      ],
      [
        'Nitric acid oxidises metals and nonmetals. Copper gives colourless NO with dilute acid and brown NO₂ with concentrated acid. Concentrated nitric acid passivates aluminium, chromium and iron by forming a protective oxide film.',
        'නයිට්‍රික් අම්ලය ලෝහ හා අලෝහ ඔක්සිකරණය කරයි. Cu සමඟ තනුක අම්ලයෙන් අවර්ණ NO ද සාන්ද්‍ර අම්ලයෙන් දුඹුරු NO₂ ද ලැබේ. සාන්ද්‍ර නයිට්‍රික් අම්ලය ආරක්ෂක ඔක්සයිඩ පටලයක් සාදා Al, Cr හා Fe අක්‍රිය කරයි.',
        '3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O • Cu + 4HNO₃ → Cu(NO₃)₂ + 2NO₂ + 2H₂O • C + 4HNO₃ → CO₂ + 4NO₂ + 2H₂O • S + 6HNO₃ → H₂SO₄ + 6NO₂ + 2H₂O • Fe + 4HNO₃ → Fe(NO₃)₃ + NO + 2H₂O',
      ],
      [
        'Nitrate reduction products depend on acid strength and metal activity. In alkaline solution aluminium reduces nitrate to ammonia.',
        'නයිට්‍රේට ඔක්සිහරණ ඵල අම්ල සාන්ද්‍රණය හා ලෝහ සක්‍රියතාව මත රඳයි. ක්ෂාරීය මාධ්‍යයේ Al මගින් නයිට්‍රේට NH₃ බවට පත්වේ.',
        '3NO₃⁻ + 8Al + 5OH⁻ + 18H₂O → 3NH₃ + 8[Al(OH)₄]⁻ • 4Zn + 10HNO₃ → 4Zn(NO₃)₂ + N₂O + 5H₂O • Zn + 4HNO₃ → Zn(NO₃)₂ + 2NO₂ + 2H₂O • Sn + 4HNO₃ → SnO₂ + 4NO₂ + 2H₂O • I₂ + 10HNO₃ → 2HIO₃ + 10NO₂ + 4H₂O',
      ],
      [
        'The nitrate brown-ring test detects an iron nitrosyl complex. Nitrite also gives NO in acid and can oxidise iodide to iodine. Iodine gives a blue-black colour with starch.',
        'නයිට්‍රේට දුඹුරු වළලු පරීක්ෂාවේ යකඩ නයිට්‍රොසිල් සංකීර්ණය හඳුනාගනී. නයිට්‍රයිට ද ආම්ලික විට NO දෙයි. එය I⁻ ඔක්සිකරණය කරයි. අයඩීන් පිෂ්ටය සමග නිල් කළු පැහැයක් දෙයි.',
        'NO₃⁻ + 3Fe²⁺ + 4H⁺ → NO + 3Fe³⁺ + 2H₂O • [Fe(H₂O)₅(NO)]²⁺ • 4HNO₃ → 4NO₂ + O₂ + 2H₂O • [Fe(H₂O)₆]²⁺ + NO → [Fe(H₂O)₅(NO)]²⁺ + H₂O • 2NO₂⁻ + 2I⁻ + 4H⁺ → 2NO + I₂ + 2H₂O',
      ],
      [
        'Nitrite interferes with nitrate tests. Ammonium ions remove nitrite as nitrogen gas before testing the remaining nitrate. Residual ammonium also releases ammonia with alkali and can give a false positive in the nitrate reduction test.',
        'නයිට්‍රයිට නයිට්‍රේට පරීක්ෂාවට බාධා කරයි. ඉතිරි නයිට්‍රේට පරීක්ෂාවට පෙර ඇමෝනියම් අයනවලින් නයිට්‍රයිට N₂ ලෙස ඉවත් කළ හැක. ඉතිරි ඇමෝනියම් ද ක්ෂාර සමග ඇමෝනියා දෙන නිසා නයිට්‍රේට පරීක්ෂාවට ව්‍යාජ ධන ප්‍රතිඵලයක් ලැබිය හැක.',
        'NH₄⁺ + NO₂⁻ → N₂ + 2H₂O • NH₄NO₂ → N₂ + 2H₂O • NO₃⁻ + 6H₂O + 8e⁻ → NH₃ + 9OH⁻ • NH₄⁺ + OH⁻ → NH₃ + H₂O',
      ],
      [
        'White, red and black phosphorus differ in structure. Only O–H hydrogen in the oxyacids is readily ionisable, so basicity follows the number of OH groups. White phosphorus consists of P₄ tetrahedra, red phosphorus contains linked units and black phosphorus has folded layers.',
        'සුදු, රතු හා කළු පොස්පරස්වල ව්‍යුහ වෙනස්ය. ඔක්සි අම්ලවල අයනීකරණය වනුයේ O–H හයිඩ්‍රජන්ය. භාෂ්මිකතාව OH ගණනට සමානය. සුදු පොස්පරස් P₄ චතුස්තලවලින් ද රතු පොස්පරස් සම්බන්ධ වූ ඒකකවලින් ද කළු පොස්පරස් නැමුණු ස්තරවලින් ද සෑදී ඇත.',
        'H₃PO₂ 1 • H₃PO₃ 2 • H₃PO₄ 3 • P₄ + 3NaOH + 3H₂O → PH₃ + 3NaH₂PO₂ • H₂P(=O)OH • HP(=O)(OH)₂ • OP(OH)₃',
      ],
      [
        'Metaphosphoric acid forms rings of phosphate units sharing oxygen atoms. Nitrogen trichloride hydrolysis produces ammonia and hypochlorous acid.',
        'මෙටා පොස්පරික් අම්ලයේ පොස්පේට ඒකක O හවුලේ තබා වළලු සාදයි. NCl₃ ජල විච්ඡේදනයෙන් NH₃ හා HOCl ලැබේ.',
        '(HPO₃)₃ • (HPO₃)₆ • NCl₃ + 3H₂O → NH₃ + 3HOCl • 3H₃PO₄ → H₃P₃O₉ + 3H₂O • 6H₃PO₄ → H₆P₆O₁₈ + 6H₂O',
      ],
      [
        'Phosphorus halide hydrolysis preserves the phosphorus oxidation state. Limited water converts PCl₅ to phosphoryl chloride. Antimony and bismuth form oxychlorides.',
        'පොස්පරස් හේලයිඩ ජල විච්ඡේදනයේ P ඔක්සිකරණ අංකය නොවෙනස්ය. සීමිත ජලයෙන් PCl₅ වෙතින් POCl₃ ලැබේ.',
        'PCl₃ + 3H₂O → H₃PO₃ + 3HCl • PCl₅ + H₂O → POCl₃ + 2HCl • BiCl₃ + H₂O ⇌ BiOCl + 2HCl • P₄ + 6Cl₂ → 4PCl₃ • PCl₃ + Cl₂ ⇌ PCl₅ • POCl₃ + 3H₂O → H₃PO₄ + 3HCl • AsCl₃ + 3H₂O ⇌ H₃AsO₃ + 3HCl • SbCl₃ + H₂O ⇌ SbOCl + 2HCl',
      ],
      [
        'Excess water gives phosphoric acid from PCl₅. Silver ions give yellow silver phosphate, soluble in nitric acid and ammonia.',
        'අතිරික්ත ජලයෙන් PCl₅ පොස්පරික් අම්ලය දෙයි. කහ රිදී පොස්පේට අවක්ෂේපය නයිට්‍රික් අම්ලයේ හා ඇමෝනියාවේ දියවේ.',
        'PCl₅ + 4H₂O → H₃PO₄ + 5HCl • 3Ag⁺ + PO₄³⁻ → Ag₃PO₄(s) • PBr₃ + 3H₂O → H₃PO₃ + 3HBr • PI₃ + 3H₂O → H₃PO₃ + 3HI • Ag₃PO₄ + 3H⁺ → 3Ag⁺ + H₃PO₄ • Ag₃PO₄ + 6NH₃ → 3[Ag(NH₃)₂]⁺ + PO₄³⁻ • 3Ba²⁺ + 2PO₄³⁻ → Ba₃(PO₄)₂(s)',
      ],
      [
        'Oxygen and bent ozone are allotropes. Ozone has two equivalent bonds by resonance. Sulfur forms puckered eight-membered rings.',
        'O₂ හා කෝණික O₃ බහුරූපී වේ. අනුනාදයෙන් O₃ බන්ධන සමාන වේ. සල්ෆර් තලීය නොවන අටැස් වළලු සාදයි.',
        'O=O • ⁻O–O⁺=O ↔ O=O⁺–O⁻ • S₈ • H₂S −2, S₈ 0, SO₂ +4, H₂SO₄ +6 • S + 2H₂SO₄ → 3SO₂ + 2H₂O • 4S + 6NaOH → 2Na₂S + Na₂S₂O₃ + 3H₂O',
      ],
      [
        'Rhombic and monoclinic sulfur differ in crystal packing. Dilute sulfuric acid releases hydrogen with Mg. Hot concentrated acid oxidises Cu and dehydrates sugar. Rhombic sulfur forms block-like crystals below about 96 °C. Above this transition the needle-shaped monoclinic form is stable up to its melting point.',
        'රොම්බීය හා ඒකාක්ෂනත සල්ෆර්වල ස්ඵටික ඇසිරීම වෙනස්ය. තනුක H₂SO₄ හා Mg වෙතින් H₂ ලැබේ. උණු සාන්ද්‍ර අම්ලය Cu ඔක්සිකරණය කරයි. 96 °C පමණට පහළින් රොම්බික සල්ෆර් කුට්ටි වැනි ස්ඵටික සාදයි. ඉන් ඉහළ ද්‍රවාංකය දක්වා ඉඳිකටු වැනි ඒකනති සල්ෆර් ස්ථායී වේ.',
        'Mg + H₂SO₄ → MgSO₄ + H₂ • Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O • C₁₂H₂₂O₁₁ → 12C + 11H₂O • H₂SO₄, H₂SO₃, H₂S₂O₇ • H₂SO₄ + SO₃ → H₂S₂O₇',
      ],
      [
        'Hydrogen peroxide has a nonplanar structure. Oxygen at −1 can be oxidised to O₂ or reduced to water.',
        'හයිඩ්‍රජන් පෙරොක්සයිඩය තලීය නොවේ. −1 අවස්ථාවේ O පරමාණු O₂ දක්වා ඔක්සිකරණය හෝ ජලය දක්වා ඔක්සිහරණය විය හැක.',
        'H₂O₂ → O₂ + 2H⁺ + 2e⁻ • H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O • 2MnO₄⁻ + 5H₂O₂ + 6H⁺ → 2Mn²⁺ + 5O₂ + 8H₂O • MnO₂ + H₂O₂ + 2H⁺ → Mn²⁺ + O₂ + 2H₂O • 2I⁻ + H₂O₂ + 2H⁺ → I₂ + 2H₂O • PbS + 4H₂O₂ → PbSO₄ + 4H₂O • 2H₂O₂ → 2H₂O + O₂',
      ],
      [
        'Sulfur dioxide acidifies water. It reduces acidified purple permanganate and orange dichromate while being oxidised to sulfate.',
        'SO₂ ජලය ආම්ලික කරයි. ආම්ලික දම් පර්මැංගනේට හා තැඹිලි ඩයික්‍රෝමේට ඔක්සිහරණය කරමින් සල්ෆේට බවට පත්වේ.',
        'SO₂ + 2H₂O → SO₄²⁻ + 4H⁺ + 2e⁻ • SO₂ + Cl₂ + 2H₂O → H₂SO₄ + 2HCl • 2Mg + SO₂ → 2MgO + S • 3Mg + SO₂ → 2MgO + MgS • 2MnO₄⁻ + 5SO₂ + 2H₂O → 2Mn²⁺ + 5SO₄²⁻ + 4H⁺ • Cr₂O₇²⁻ + 3SO₂ + 2H⁺ → 2Cr³⁺ + 3SO₄²⁻ + H₂O • 2Fe³⁺ + SO₂ + 2H₂O → 2Fe²⁺ + SO₄²⁻ + 4H⁺ • H₂O₂ + SO₂ → H₂SO₄',
      ],
      [
        'Sulfur trioxide combines with water to form sulfuric acid. Hydrogen sulfide is a weak diprotic acid giving hydrogensulfide then sulfide.',
        'SO₃ ජලය සමඟ සල්ෆියුරික් අම්ලය සාදයි. දුබල ද්විප්‍රෝටික H₂S පළමුව හයිඩ්‍රජන් සල්ෆයිඩ අයනද පසුව සල්ෆයිඩ අයනද දෙයි.',
        'SO₃ + H₂O → H₂SO₄ • H₂S ⇌ H⁺ + HS⁻ • HS⁻ ⇌ H⁺ + S²⁻ • SO₂ + H₂O ⇌ H⁺ + HSO₃⁻ • HSO₃⁻ ⇌ H⁺ + SO₃²⁻ • SO₃²⁻ + H₂O → SO₄²⁻ + 2H⁺ + 2e⁻ • H₂S + NaOH → NaHS + H₂O • NaHS + NaOH → Na₂S + H₂O',
      ],
      [
        'Hydrogen sulfide precipitates black lead and copper sulfides. Both H₂S and SO₂ are reducing agents but together they form yellow sulfur.',
        'H₂S කළු ඊයම් හා තඹ සල්ෆයිඩ අවක්ෂේප දෙයි. H₂S හා SO₂ දෙකම ඔක්සිහාරක වුවත් එකිනෙක සමඟ කහ සල්ෆර් දෙයි.',
        'Pb²⁺ + H₂S → PbS + 2H⁺ • 2H₂S + SO₂ → 3S + 2H₂O • Cu²⁺ + H₂S → CuS + 2H⁺ • 2MnO₄⁻ + 5H₂S + 6H⁺ → 2Mn²⁺ + 5S + 8H₂O • Cr₂O₇²⁻ + 3H₂S + 8H⁺ → 2Cr³⁺ + 3S + 7H₂O • H₂S + I₂ → S + 2HI',
      ],
      [
        'Halogens become darker down Group 17. Chlorine displaces bromide and iodide. In water and cold dilute alkali chlorine disproportionates. Fluorine is pale yellow, chlorine yellow-green, bromine a red-brown liquid and iodine a dark solid with violet vapour.',
        '17 කාණ්ඩයේ පහළට වර්ණය තද වේ. Cl₂ බ්‍රෝමයිඩ හා අයඩයිඩ විස්ථාපනය කරයි. ජලයේ හා සිසිල් තනුක ක්ෂාරයේදී Cl₂ අසමානුපාත වේ. ෆ්ලුවොරීන් ලා කහය. ක්ලෝරීන් කහ කොළය. බ්‍රෝමීන් රතු දුඹුරු ද්‍රවයකි. අයඩීන් දම් වාෂ්ප දෙන අඳුරු ඝනයකි.',
        'Cl₂ + 2I⁻ → 2Cl⁻ + I₂ • Cl₂ + H₂O ⇌ HCl + HOCl • Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O • Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂ • 2HOCl → 2HCl + O₂ • CaO + Cl₂ → Ca(OCl)Cl',
      ],
      [
        'More oxygen increases chlorine oxyacid strength. Hydrogen halide acidity rises as H–X bonds weaken. Hydrogen bonding raises the boiling point of HF. Hot concentrated alkali produces chlorate(V). The boiling points listed are approximate normal boiling points.',
        'O වැඩි වනවිට ක්ලෝරීන් ඔක්සි අම්ල ප්‍රබල වේ. H–X බන්ධනය දුර්වල වනවිට ආම්ලිකතාව වැඩිවේ. හයිඩ්‍රජන් බන්ධන නිසා HF තාපාංකය ඉහළය. උණු සාන්ද්‍ර ක්ෂාරයෙන් ක්ලෝරේට්(V) සෑදේ. දී ඇති අගයන් ආසන්න සාමාන්‍ය තාපාංක වේ.',
        'HClO < HClO₂ < HClO₃ < HClO₄ • HF < HCl < HBr < HI • 3Cl₂ + 6OH⁻ → 5Cl⁻ + ClO₃⁻ + 3H₂O • HF 20 °C, HCl −85 °C, HBr −67 °C, HI −35 °C • HCl + H₂O → H₃O⁺ + Cl⁻',
      ],
      [
        'Closed valence shells explain low noble gas reactivity. Heavier xenon forms several fluorides with different shapes. XeF₆ has six bonding pairs and one lone pair around xenon, giving a distorted octahedral arrangement.',
        'පිරුණු සංයුජතා කවච නිසා උච්ච වායු අඩු ප්‍රතික්‍රියාශීලීතාවක් දක්වයි. සෙනෝන් විවිධ හැඩ ඇති ෆ්ලුවොරයිඩ සාදයි. XeF₆ හි Xe වටා බන්ධන යුගල හයක් හා එකසර යුගලයක් ඇති බැවින් විකෘත අෂ්ටතලීය හැඩයක් ලැබේ.',
        'He, Ne, Ar, Kr, Xe, Rn • XeF₂ linear රේඛීය • XeF₄ square planar සමචතුරස්‍ර තලීය • XeF₆ • He 1s² • Ne–Rn ns²np⁶ • XeO₃',
      ],
    ],
  },
  {
    title: ['d-block elements', 'd ගොනුවේ මූලද්‍රව්‍ය'],
    unit: 6,
    pages: [
      [
        'Transition elements have an incomplete d subshell in an atom or common ion. Remove 4s electrons first when forming cations. Zinc belongs to the d block but its atom and normal ion both have a filled d subshell.',
        'ආන්තරික මූලද්‍රව්‍යයක පරමාණුවේ හෝ පොදු අයනයක d උපකවචය අසම්පූර්ණය. කැටායන සෑදීමේදී මුලින් 4s ඉවත් වේ. Zn යනු d ගොනුවේ මූලද්‍රව්‍යයකි. එහෙත් එහි පරමාණුවේත් සාමාන්‍ය අයනයේත් d උපකවචය පිරී ඇත.',
        'Cr [Ar]3d⁵4s¹ • Cu [Ar]3d¹⁰4s¹ • Cu²⁺ 3d⁹ • Sc [Ar]3d¹4s² • Ti [Ar]3d²4s² • V [Ar]3d³4s² • Mn [Ar]3d⁵4s² • Fe [Ar]3d⁶4s² • Co [Ar]3d⁷4s² • Ni [Ar]3d⁸4s² • Zn [Ar]3d¹⁰4s² • Zn²⁺ [Ar]3d¹⁰',
      ],
      [
        'On the plot of first ionisation energy against atomic number the peaks are noble gases and the troughs are alkali metals. In the separate table of successive ionisations a large jump marks the first removal from a noble gas core.',
        'පරමාණුක ක්‍රමාංකයට එරෙහිව පළමු අයනීකරණ ශක්තියේ ප්‍රස්තාරයේ උපරිම උච්ච වායුවලටත් අවම ක්ෂාර ලෝහවලටත් අයත් වේ. අනුක්‍රමික අයනීකරණ ශක්ති වගුවේ උච්ච වායු වින්‍යාසයෙන් ඉලෙක්ට්‍රෝනයක් ඉවත් කරන විට විශාල වැඩිවීමකි.',
        'Sc → Sc³⁺ [Ar] • Ti → Ti⁴⁺ [Ar] • Sc I₄ ≫ I₃ • Ti I₅ ≫ I₄ • He → Li, Ne → Na, Ar → K',
      ],
      [
        'Across the first transition series nuclear charge increases but extra 3d electrons partly shield it, so radii change relatively little. For a given element the ion with the higher positive charge is smaller. The same nucleus attracts fewer electrons.',
        'පළමු ආන්තරික ශ්‍රේණියේ න්‍යෂ්ටික ආරෝපණය වැඩිවුවද 3d ඉලෙක්ට්‍රෝන ආවරණය නිසා අරය වෙනස් වන්නේ සුළු වශයෙනි. එකම මූලද්‍රව්‍යයේ වැඩි ධන ආරෝපණය ඇති අයනය කුඩාය. එකම න්‍යෂ්ටිය අඩු ඉලෙක්ට්‍රෝන ගණනක් ආකර්ෂණය කරයි.',
        'Sc Ti V Cr Mn Fe Co Ni Cu Zn • Fe²⁺ 3d⁶ → Fe³⁺ 3d⁵ • Cr²⁺ 3d⁴ → Cr³⁺ 3d³',
      ],
      [
        'Strong metallic bonding gives high melting points. The graph dips at manganese and falls sharply at zinc with its filled d subshell.',
        'ප්‍රබල ලෝහක බන්ධන නිසා ද්‍රවාංක ඉහළය. Mn අසල පහළ යන ප්‍රස්තාරය d උපකවචය පිරුණු Zn හි දැඩිව පහළ බසී.',
        'Sc ≈ 1540 °C, Ti ≈ 1670 °C, V ≈ 1910 °C, Cr ≈ 1910 °C, Mn ≈ 1246 °C • Fe ≈ 1538 °C, Co ≈ 1495 °C, Ni ≈ 1455 °C, Cu ≈ 1085 °C, Zn ≈ 420 °C',
      ],
      [
        'Similar 3d and 4s energies allow variable oxidation numbers. The highest common state rises to manganese. Oxygen stabilises high states.',
        '3d හා 4s ශක්ති සමීප නිසා විචල්‍ය ඔක්සිකරණ අංක ඇත. උපරිම පොදු අංකය Mn දක්වා වැඩිවේ. O ඉහළ අවස්ථා ස්ථායී කරයි.',
        'Sc₂O₃ +3 • TiO₂ +4 • V₂O₅ +5 • CrO₃ +6 • Mn₂O₇ +7 • Ti +2, +3, +4 • V +2, +3, +4, +5 • Cr +2, +3, +6 • Mn +2, +3, +4, +6, +7 • Fe +2, +3 • Co +2, +3 • Ni +2 • Cu +1, +2 • Zn +2',
      ],
      [
        'Transition metals catalyse reactions by surface adsorption or changes of oxidation state. Match each process with its catalyst.',
        'පෘෂ්ඨ අධිශෝෂණය හෝ ඔක්සිකරණ අංක වෙනස්වීම මගින් ආන්තරික ලෝහ උත්ප්‍රේරණය කරයි.',
        'N₂ + 3H₂ ⇌ 2NH₃ (Fe) • 2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅) • C₂H₄ + H₂ → C₂H₆ (Ni) • 2H₂O₂ → 2H₂O + O₂ (MnO₂) • 2KClO₃ → 2KCl + 3O₂ (MnO₂) • 4NH₃ + 5O₂ → 4NO + 6H₂O (Pt)',
      ],
      [
        'An intermediate catalyst is regenerated. In the persulfate–iodide reaction Fe²⁺ and Fe³⁺ transfer electrons in two stages. The catalyst cancels when the two steps are added. It changes the activation pathway without changing the equilibrium constant.',
        'පර්සල්ෆේට හා අයඩයිඩ අතර ප්‍රතික්‍රියාවේ Fe²⁺ හා Fe³⁺ පියවර දෙකකින් ඉලෙක්ට්‍රෝන හුවමාරු කරයි. උත්ප්‍රේරකය නැවත ලැබේ. පියවර දෙක එකතු කළ විට උත්ප්‍රේරකය කැපී යයි. එය සමතුලිතතා නියතය වෙනස් නොකර ප්‍රතික්‍රියා මාර්ගය වෙනස් කරයි.',
        'S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺ • 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ • S₂O₈²⁻ + 2I⁻ → 2SO₄²⁻ + I₂ • SO₂ + V₂O₅ → SO₃ + V₂O₄ • 2V₂O₄ + O₂ → 2V₂O₅',
      ],
      [
        'A ligand donates a lone pair to a central ion. Ligand substitution can change colour and coordination geometry.',
        'ලිගන්ඩය මධ්‍ය අයනයට එකසර යුගලයක් දෙයි. ලිගන්ඩ ආදේශයෙන් වර්ණය හා සංගණන ජ්‍යාමිතිය වෙනස් විය හැක.',
        '[Cu(H₂O)₆]²⁺ pale blue ළා නිල් • [Cu(NH₃)₄(H₂O)₂]²⁺ deep blue තද නිල් • [Cr(H₂O)₆]³⁺ violet දම් • [Mn(H₂O)₆]²⁺ pale pink ළා රෝස • [Fe(H₂O)₆]²⁺ pale green ළා කොළ • [Co(H₂O)₆]²⁺ pink රෝස • [Ni(H₂O)₆]²⁺ green කොළ • [CoCl₄]²⁻ blue නිල්',
      ],
      [
        'Ion colour depends on oxidation state. Ions with d⁰ or d¹⁰ usually lack d–d transitions, though charge transfer can give intense colours.',
        'අයන වර්ණය ඔක්සිකරණ තත්ත්වය අනුව වෙනස් වේ. d⁰ හා d¹⁰ හි d–d සංක්‍රමණ නැතත් ආරෝපණ හුවමාරුවෙන් වර්ණ ලැබිය හැක.',
        'Sc³⁺, Zn²⁺ colourless අවර්ණ • MnO₄⁻ purple දම් • Ti³⁺ 3d¹ violet දම් • CrO₄²⁻ yellow කහ • Cr₂O₇²⁻ orange තැඹිලි • MnO₄²⁻ green කොළ • Cu⁺ 3d¹⁰ colourless අවර්ණ',
      ],
      [
        'Titanium is light and resists corrosion due to protective oxide. Vanadium forms oxides in four common oxidation states.',
        'Ti සැහැල්ලුය. ආරක්ෂිත ඔක්සයිඩ පටලය විඛාදනය වළක්වයි. V පොදු ඔක්සිකරණ තත්ත්ව හතරක ඔක්සයිඩ සාදයි.',
        'TiCl₄ + 2Mg → Ti + 2MgCl₂ • VO, V₂O₃, VO₂, V₂O₅ • TiO₂ + 2Cl₂ + 2C → TiCl₄ + 2CO • Ti [Ar]3d²4s² • V [Ar]3d³4s² • VO +2, V₂O₃ +3, VO₂ +4, V₂O₅ +5',
      ],
      [
        'Successive reduction of vanadium changes solution colour. Chromium(II) is readily oxidised to chromium(III).',
        'වැනේඩියම් අනුක්‍රමිකව ඔක්සිහරණය කිරීමෙන් ද්‍රාවණයේ වර්ණය වෙනස් වේ. Cr²⁺ පහසුවෙන් Cr³⁺ වේ.',
        'VO₂⁺ yellow කහ → VO²⁺ blue නිල් → V³⁺ green කොළ → V²⁺ violet දම් • Cr²⁺ → Cr³⁺ + e⁻ • VO₂⁺ + 2H⁺ + e⁻ → VO²⁺ + H₂O • VO²⁺ + 2H⁺ + e⁻ → V³⁺ + H₂O • V³⁺ + e⁻ → V²⁺ • 4Cr²⁺ + O₂ + 4H⁺ → 4Cr³⁺ + 2H₂O',
      ],
      [
        'Chromium(III) forms octahedral complexes. Its hydroxide is amphoteric. Alkaline peroxide oxidises it to yellow chromate.',
        'Cr³⁺ අෂ්ටතලීය සංකීර්ණ සාදයි. එහි හයිඩ්‍රොක්සයිඩය උභයගුණීය. ක්ෂාරීය පෙරොක්සයිඩය එය කහ ක්‍රෝමේට බවට ඔක්සිකරණය කරයි.',
        'Cr³⁺ + 3OH⁻ → Cr(OH)₃ • 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O • Cr(OH)₃ + 3H⁺ → Cr³⁺ + 3H₂O • Cr(OH)₃ + 3OH⁻ → [Cr(OH)₆]³⁻ • 2Cr(OH)₃ + 3H₂O₂ + 4OH⁻ → 2CrO₄²⁻ + 8H₂O • Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O',
      ],
      [
        'Chromium oxides become more acidic at higher oxidation numbers. Pale pink manganese(II) gives a light precipitate that darkens in air.',
        'Cr ඔක්සයිඩවල ඔක්සිකරණ අංකය සමඟ ආම්ලිකතාව වැඩිවේ. ළා රෝස Mn²⁺ දෙන ලා පැහැ අවක්ෂේපය වාතයේදී අඳුරු වේ.',
        'CrO → Cr₂O₃ → CrO₃ • Mn²⁺ + 2OH⁻ → Mn(OH)₂ • CrO +2 basic භාස්මික • Cr₂O₃ +3 amphoteric උභයගුණී • CrO₃ +6 acidic ආම්ලික • 2Mn(OH)₂ + O₂ → 2MnO₂ + 2H₂O • Mn(OH)₂ + H₂O₂ → MnO₂ + 2H₂O',
      ],
      [
        'Brown manganese dioxide oxidises chloride in strong acid. Green manganate disproportionates on acidification to purple permanganate and manganese dioxide.',
        'දුඹුරු MnO₂ ප්‍රබල ආම්ලික මාධ්‍යයේ Cl⁻ ඔක්සිකරණය කරයි. කොළ මැංගනේට ආම්ලික කළ විට දම් පර්මැංගනේට හා MnO₂ ලැබේ.',
        'MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O • 3MnO₄²⁻ + 4H⁺ → 2MnO₄⁻ + MnO₂ + 2H₂O • MnO₂ + 4H⁺ + 2e⁻ → Mn²⁺ + 2H₂O • 2MnO₂ + 4KOH + O₂ → 2K₂MnO₄ + 2H₂O • MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O • 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
      ],
      [
        'Iron forms +2 and +3 ions. Dilute nonoxidising acid forms iron(II) and hydrogen. Steam gives mixed-valence magnetite.',
        'යකඩ +2 හා +3 අයන සාදයි. තනුක ඔක්සිකාරක නොවන අම්ලවලින් Fe²⁺ හා H₂ ලැබේ. හුමාලයෙන් මිශ්‍ර සංයුජ මැග්නටයිට් ලැබේ.',
        'Fe + 2H⁺ → Fe²⁺ + H₂ • 3Fe + 4H₂O → Fe₃O₄ + 4H₂ • Fe [Ar]3d⁶4s² • FeO +2, Fe₂O₃ +3, Fe₃O₄ = FeO·Fe₂O₃ • Fe + H₂SO₄ → FeSO₄ + H₂ • Fe + 2Fe³⁺ → 3Fe²⁺',
      ],
      [
        'The green iron(II) hydroxide precipitate turns reddish brown in air. Iron(II) also forms hexacyanoferrate(II).',
        'කොළ Fe(OH)₂ අවක්ෂේපය වාතයේ රතු දුඹුරු පැහැයට හැරේ. Fe²⁺ හෙක්සාසයනොෆෙරේට්(II) සාදයි.',
        '4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃ • [Fe(CN)₆]⁴⁻ • Fe²⁺ + 2OH⁻ → Fe(OH)₂ • Fe³⁺ + 3OH⁻ → Fe(OH)₃ • Fe²⁺ + 6CN⁻ ⇌ [Fe(CN)₆]⁴⁻ • [Fe(H₂O)₆]³⁺ + H₂O ⇌ [Fe(H₂O)₅OH]²⁺ + H₃O⁺',
      ],
      [
        'Iron(III) with thiocyanate gives blood red, and with ferrocyanide gives Prussian blue. Hydrated cobalt(II) is pink.',
        'Fe³⁺ තයෝසයනේට සමඟ ලේ රතුද ෆෙරෝසයනේට සමඟ ප්‍රෂියන් නිල්ද ලබාදෙයි. සජල Co²⁺ රෝසය.',
        'Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ • 4Fe³⁺ + 3[Fe(CN)₆]⁴⁻ → Fe₄[Fe(CN)₆]₃ • Fe³⁺ + 6CN⁻ ⇌ [Fe(CN)₆]³⁻ • Co [Ar]3d⁷4s² • Co²⁺ + 2OH⁻ → Co(OH)₂ • Co²⁺ + CO₃²⁻ → CoCO₃',
      ],
      [
        'Chloride converts pink octahedral cobalt(II) into blue tetrahedral tetrachlorocobaltate. Ammonia stabilises cobalt(III) after oxidation.',
        'Cl⁻ මගින් රෝස අෂ්ටතලීය Co²⁺ සංකීර්ණය නිල් චතුස්තලීය සංකීර්ණයට හැරේ. NH₃ ඔක්සිකරණයෙන් පසු Co³⁺ ස්ථායී කරයි.',
        '[Co(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CoCl₄]²⁻ + 6H₂O • [Co(H₂O)₆]²⁺ + 6NH₃ ⇌ [Co(NH₃)₆]²⁺ + 6H₂O • 4[Co(NH₃)₆]²⁺ + O₂ + 2H₂O → 4[Co(NH₃)₆]³⁺ + 4OH⁻',
      ],
      [
        'Nickel(II) forms a green hydroxide and a blue-violet ammine complex. Nickel metal catalyses hydrogenation.',
        'Ni²⁺ කොළ හයිඩ්‍රොක්සයිඩයක් හා නිල් දම් ඇමීන සංකීර්ණයක් සාදයි. Ni ලෝහය හයිඩ්‍රජනීකරණය උත්ප්‍රේරණය කරයි.',
        'Ni²⁺ + 2OH⁻ → Ni(OH)₂ • [Ni(NH₃)₆]²⁺ • Ni [Ar]3d⁸4s² • [Ni(H₂O)₆]²⁺ + 6NH₃ ⇌ [Ni(NH₃)₆]²⁺ + 6H₂O • [Ni(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [NiCl₄]²⁻ + 6H₂O',
      ],
      [
        'Dimethylglyoxime gives a red precipitate with nickel(II). Copper(I) disproportionates in water. Reduction of alkaline copper(II) gives brick-red Cu₂O.',
        'ඩයිමෙතිල්ග්ලයොක්සීම් Ni²⁺ සමඟ රතු අවක්ෂේපයක් දෙයි. Cu⁺ ජලයේ අසමානුපාත වේ. ක්ෂාරීය Cu²⁺ ඔක්සිහරණයෙන් ගඩොල් රතු Cu₂O ලැබේ.',
        'Ni(DMG)₂ • 2Cu⁺ → Cu²⁺ + Cu • Ni²⁺ + 2H₂dmg + 2OH⁻ → Ni(Hdmg)₂ + 2H₂O • 2Cu²⁺ + 2OH⁻ + 2e⁻ → Cu₂O + H₂O • RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O + 3H₂O',
      ],
      [
        'Iodide reduces copper(II), producing white CuI and iodine. Cu⁺ is stabilised by precipitation or complex formation.',
        'I⁻ මගින් Cu²⁺ ඔක්සිහරණය වී සුදු CuI හා අයඩින් ලැබේ. අවක්ෂේප හෝ සංකීර්ණ සෑදීමෙන් Cu⁺ ස්ථායී වේ.',
        '2Cu²⁺ + 4I⁻ → 2CuI(s) + I₂ • CuCl + 2NH₃ ⇌ [Cu(NH₃)₂]⁺ + Cl⁻ • CuCl + Cl⁻ ⇌ [CuCl₂]⁻ • [CuCl₂]⁻ + Cl⁻ ⇌ [CuCl₃]²⁻ • 4[Cu(NH₃)₂]⁺ + O₂ + 8NH₃ + 2H₂O → 4[Cu(NH₃)₄]²⁺ + 4OH⁻',
      ],
      [
        'Copper(II) hydroxide is light blue and gives black oxide on heating. Excess ammonia dissolves the precipitate to give a deep blue solution.',
        'ළා නිල් Cu(OH)₂ රත් කළ විට කළු ඔක්සයිඩය ලැබේ. අතිරික්ත NH₃ සමඟ අවක්ෂේපය දියවී තද නිල් ද්‍රාවණයක් ලැබේ.',
        'Cu²⁺ + 2OH⁻ → Cu(OH)₂ • Cu(OH)₂ → CuO + H₂O • [Cu(NH₃)₄(H₂O)₂]²⁺ • [Cu(H₂O)₆]²⁺ + 4NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4H₂O • [Cu(H₂O)₆]²⁺ + 4Cl⁻ ⇌ [CuCl₄]²⁻ + 6H₂O • Cu + 2H₂SO₄ → CuSO₄ + SO₂ + 2H₂O',
      ],
      [
        'Compare aqua, ammine and chloro complexes. Identify the metal by both the first precipitate and its behaviour in excess reagent. Excess aqueous ammonia dissolves the hydroxides of copper(II) and nickel(II) by complexation. The iron hydroxides remain as precipitates.',
        'ජල, ඇමීන හා ක්ලෝරෝ සංකීර්ණ සසඳන්න. පළමු අවක්ෂේපය හා අතිරික්ත ප්‍රතිකාරකයේ හැසිරීම දෙකෙන්ම ලෝහය හඳුනාගන්න. වැඩිපුර ජලීය ඇමෝනියා සමග සංකීර්ණ සෑදී තඹ(II) හා නිකල්(II) හයිඩ්‍රොක්සයිඩ දියවේ. යකඩ හයිඩ්‍රොක්සයිඩ අවක්ෂේප ලෙස ඉතිරි වේ.',
        '[Fe(H₂O)₆]²⁺ green කොළ • [Ni(NH₃)₆]²⁺ violet දම් • [CuCl₄]²⁻ yellow කහ • [CoCl₄]²⁻ blue නිල් • [Cr(H₂O)₆]³⁺ violet දම් • [Cu(NH₃)₄(H₂O)₂]²⁺ deep blue තද නිල්',
      ],
      [
        'Add the persulfate reduction and iodide oxidation half-equations. Cancel electrons and check the total charge on each side. Each iodine loses one electron. Each oxygen of the peroxide bridge gains one electron and changes from −1 to −2. Sulfur stays at +6.',
        'පර්සල්ෆේට ඔක්සිහරණ හා අයඩයිඩ ඔක්සිකරණ අර්ධ සමීකරණ එකතු කරන්න. ඉලෙක්ට්‍රෝන කපා දෙපස මුළු ආරෝපණ සසඳන්න. එක් අයඩීන් පරමාණුවකට ඉලෙක්ට්‍රෝනයක් බැගින් අහිමි වේ. පෙරොක්සයිඩ සේතුවේ O දෙක එක බැගින් ඉලෙක්ට්‍රෝන ගෙන −1 සිට −2 ට යයි. S හි +6 නොවෙනස් වේ.',
        'S₂O₈²⁻ + 2e⁻ → 2SO₄²⁻ • 2I⁻ → I₂ + 2e⁻ • S₂O₈²⁻ + 2I⁻ → I₂ + 2SO₄²⁻ • −2 + 2(−1) = −4 = 2(−2) + 0 • S₂O₈²⁻ = ⁻O₃S–O–O–SO₃⁻',
      ],
    ],
  },
  {
    title: ['Organic reactions', 'කාබනික ප්‍රතික්‍රියා'],
    unit: 7,
    pages: [
      [
        'Aldehydes carry at least one H on the carbonyl carbon, ketones two carbon groups. Oxidise primary and secondary alcohols respectively.',
        'ඇල්ඩිහයිඩයේ කාබොනයිල් C වෙත H එකක්වත් බැඳේ. කීටෝනයේ කාබන් කාණ්ඩ දෙකක් බැඳේ. පිළිවෙළින් ප්‍රාථමික හා ද්විතීයික ඇල්කොහොල ඔක්සිකරණයෙන් ලැබේ.',
        'RCH₂OH + [O] → RCHO + H₂O • R₂CHOH + [O] → R₂CO + H₂O • HC≡CH + H₂O → CH₃CHO • CH₃CH₂OH + [O] → CH₃CHO + H₂O • CH₃CH(OH)CH₃ + [O] → CH₃COCH₃ + H₂O • RCHO + [O] → RCOOH',
      ],
      [
        'The polar carbonyl group attracts nucleophiles at carbon. Alkyl groups donate electrons and hinder approach, making ketones less reactive. The trigonal planar carbon becomes tetrahedral on addition. Attack can occur from either face.',
        'ධ්‍රැවීය කාබොනයිල් කාණ්ඩයේ C වෙත නියුක්ලියෝෆයිල ඇදේ. ඇල්කිල් කාණ්ඩ ඉලෙක්ට්‍රෝන දීම හා අවකාශ බාධාව නිසා කීටෝන අඩුවෙන් ප්‍රතික්‍රියා කරයි. ආකලනයේදී ත්‍රිකෝණ තලීය කාබන් චතුස්තලීය වේ. දෙපසින්ම ප්‍රහාරය සිදු විය හැක.',
        'HCHO > CH₃CHO > CH₃COCH₃ • R₂Cδ⁺=Oδ⁻ + Nu⁻ → R₂C(O⁻)Nu • R₂C(O⁻)Nu + H₂O ⇌ R₂C(OH)Nu + OH⁻',
      ],
      [
        'Cyanohydrin formation adds one carbon. Cyanide attacks carbonyl carbon, the π pair shifts to oxygen and the alkoxide accepts a proton.',
        'සයනොහයිඩ්‍රින් සෑදීමෙන් C එකක් වැඩිවේ. CN⁻ කාබොනයිල් C වෙත පහර දෙයි. π යුගලය O වෙත ගොස් ඇල්කොක්සයිඩය ප්‍රෝටෝනයක් ගනී.',
        'CH₃CHO + HCN ⇌ CH₃CH(OH)CN • CH₃CHO + CN⁻ → CH₃CH(O⁻)CN • CH₃CH(O⁻)CN + HCN → CH₃CH(OH)CN + CN⁻ • (CH₃)₂CO + HCN ⇌ (CH₃)₂C(OH)CN',
      ],
      [
        'Grignard addition forms a carbon–carbon bond. Hydrolysis of the magnesium alkoxide gives an alcohol.',
        'ග්‍රීඤ්ඤා ආකලනයෙන් C–C බන්ධනයක් සැදේ. මැග්නීසියම් ඇල්කොක්සයිඩය ජල විච්ඡේදනයෙන් ඇල්කොහොලයක් ලැබේ.',
        'CH₃COCH₃ + CH₃MgBr → (CH₃)₃COMgBr → (CH₃)₃COH • HCHO + CH₃MgBr → CH₃CH₂OMgBr • CH₃CH₂OMgBr + H₂O → CH₃CH₂OH + Mg(OH)Br • (CH₃)₃COMgBr + H₂O → (CH₃)₃COH + Mg(OH)Br',
      ],
      [
        'Primary amines condense with carbonyl compounds to form imines. The 2,4-DNPH test gives a yellow or orange hydrazone precipitate.',
        'ප්‍රාථමික ඇමීන කාබොනයිල් සමඟ ඝනීභවනය වී ඉමීන දෙයි. 2,4-DNPH පරීක්ෂාවේ කහ හෝ තැඹිලි හයිඩ්‍රසෝන අවක්ෂේපයක් ලැබේ.',
        'R₂CO + R′NH₂ ⇌ R₂C=NR′ + H₂O • CH₃CHO + CH₃NH₂ ⇌ CH₃CH=NCH₃ + H₂O • R₂CO + H₂NNHC₆H₃(NO₂)₂ → R₂C=NNHC₆H₃(NO₂)₂ + H₂O',
      ],
      [
        'In hydrazone formation terminal nitrogen attacks carbon, followed by proton transfer and water loss. An α hydrogen beside C=O can be removed by base.',
        'හයිඩ්‍රසෝන සෑදීමේදී අග්‍ර N කාබන් වෙත පහර දෙයි. ප්‍රෝටෝන හුවමාරුවෙන් පසු ජලය ඉවත් වේ. C=O අසල α හයිඩ්‍රජන් භෂ්මයකින් ඉවත් කළ හැක.',
        'R₂C=NNHAr • CH₃CHO + OH⁻ ⇌ ⁻CH₂CHO + H₂O • ⁻CH₂–CH=O ↔ CH₂=CH–O⁻ • R₂C(OH)NHNHAr → R₂C=NNHAr + H₂O',
      ],
      [
        'An enolate from ethanal attacks a second ethanal molecule. The aldol product loses water on heating to give a conjugated aldehyde. The four-carbon product is 3-hydroxybutanal. Water loss gives but-2-enal.',
        'එතනැල් එනොලේටය තවත් එතනැල් අණුවකට පහර දෙයි. ඇල්ඩෝල් ඵලය රත් කිරීමෙන් ජලය ඉවත් වී සංයුග්මිත ඇල්ඩිහයිඩයක් ලැබේ. කාබන් හතරක් ඇති ඵලය 3-හයිඩ්‍රොක්සිබියුටනැල්ය. ජලය ඉවත් වී බියුට්-2-ඊනැල් සෑදේ.',
        '2CH₃CHO → CH₃CH(OH)CH₂CHO → CH₃CH=CHCHO + H₂O • ⁻CH₂CHO + CH₃CHO → CH₃CH(O⁻)CH₂CHO • CH₃CH(O⁻)CH₂CHO + H₂O → CH₃CH(OH)CH₂CHO + OH⁻',
      ],
      [
        'Benzaldehyde lacks α hydrogen. In concentrated alkali the Cannizzaro reaction oxidises one molecule and reduces another. Methanal also has no α carbon. In the products its carbon has oxidation numbers +2 and −2 instead of zero.',
        'බෙන්සැල්ඩිහයිඩයේ α හයිඩ්‍රජන් නැත. සාන්ද්‍ර ක්ෂාරයේ කැනිසාරෝ ප්‍රතික්‍රියාවෙන් එක් අණුවක් ඔක්සිකරණය වී අනෙක ඔක්සිහරණය වේ. මෙතනැල්හි ද α කාබන් නොමැත. එහි කාබන්හි ඔක්සිකරණ අංකය ශූන්‍යයේ සිට ඵලවල +2 හා −2 දක්වා වෙනස් වේ.',
        '2C₆H₅CHO + OH⁻ → C₆H₅COO⁻ + C₆H₅CH₂OH • 2HCHO + NaOH → HCOONa + CH₃OH • C₆H₅COO⁻ + H⁺ → C₆H₅COOH',
      ],
      [
        'Aldehydes oxidise readily to carboxylic acids. Aliphatic aldehydes reduce blue alkaline copper(II) to brick-red copper(I) oxide.',
        'ඇල්ඩිහයිඩ පහසුවෙන් කාබොක්සිලික් අම්ල වේ. ඇලිෆැටික ඇල්ඩිහයිඩ නිල් ක්ෂාරීය Cu²⁺ ගඩොල් රතු Cu₂O බවට ඔක්සිහරණය කරයි.',
        'RCHO + 2Cu²⁺ + 5OH⁻ → RCOO⁻ + Cu₂O + 3H₂O • RCHO + 3OH⁻ → RCOO⁻ + 2H₂O + 2e⁻ • 2Cu²⁺ + 2OH⁻ + 2e⁻ → Cu₂O + H₂O • CH₃CHO + [O] → CH₃COOH',
      ],
      [
        'Tollens’ reagent gives a silver mirror with an aldehyde. Ordinary ketones resist mild oxidation.',
        'ඇල්ඩිහයිඩ ටොලන්ස් ප්‍රතිකාරකය සමඟ රිදී කැඩපතක් දෙයි. සාමාන්‍ය කීටෝන මෘදු ඔක්සිකාරකවලට ප්‍රතිරෝධීය.',
        'RCHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → RCOO⁻ + 2Ag + 4NH₃ + 2H₂O • Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺ • [Ag(NH₃)₂]⁺ + e⁻ → Ag + 2NH₃ • n(Ag) = 2n(RCHO)',
      ],
      [
        'Clemmensen reduction replaces carbonyl oxygen by two hydrogen atoms. Hydride reduction retains oxygen as OH.',
        'ක්ලෙමන්සන් ඔක්සිහරණයෙන් කාබොනයිල් O වෙනුවට H දෙකක් ලැබේ. හයිඩ්‍රයිඩ ඔක්සිහරණයේ O පවතින්නේ OH ලෙසය.',
        'R₂CO + 4[H] → R₂CH₂ + H₂O (Zn/Hg, HCl) • R₂CO + 2[H] → R₂CHOH (NaBH₄) • CH₃CHO + 2[H] → CH₃CH₂OH • CH₃COCH₃ + 2[H] → CH₃CH(OH)CH₃ • CH₃COCH₃ + 4[H] → CH₃CH₂CH₃ + H₂O',
      ],
      [
        'Carboxylic acids form by oxidising primary alcohols or aldehydes, hydrolysing nitriles or carboxylating Grignard reagents.',
        'ප්‍රාථමික ඇල්කොහොල හෝ ඇල්ඩිහයිඩ ඔක්සිකරණය, නයිට්‍රයිල ජල විච්ඡේදනය හෝ ග්‍රීඤ්ඤා සමඟ CO₂ යෙදීමෙන් කාබොක්සිලික් අම්ල ලැබේ.',
        'RCH₂OH → RCHO → RCOOH • RMgX + CO₂ → RCOOMgX → RCOOH • RCN + 2H₂O + H⁺ → RCOOH + NH₄⁺ • RCN + H₂O + OH⁻ → RCOO⁻ + NH₃ • RCOOMgX + HCl → RCOOH + MgXCl',
      ],
      [
        'Oxidising a benzene side chain bearing benzylic hydrogen gives benzoic acid. Resonance stabilises the carboxylate ion. The two C–O bonds become equivalent in the ion. Electron-withdrawing groups stabilise its negative charge.',
        'බෙන්සිලික H සහිත බෙන්සීන් පාර්ශ්ව දාමයක් ඔක්සිකරණයෙන් බෙන්සොයික් අම්ලය ලැබේ. අනුනාදයෙන් කාබොක්සිලේට අයනය ස්ථායී වේ. අයනය තුළ C–O බන්ධන දෙක සමාන වේ. ඉලෙක්ට්‍රෝන ආකර්ෂක කාණ්ඩ එහි ඍණ ආරෝපණය ස්ථායී කරයි.',
        'C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O • RCOOH ⇌ RCOO⁻ + H⁺ • R–C(=O)–O⁻ ↔ R–C(–O⁻)=O • Ka = [RCOO⁻][H⁺]/[RCOOH]',
      ],
      [
        'Acids release CO₂ from bicarbonate, form esters with alcohols and give primary alcohols on LiAlH₄ reduction.',
        'අම්ල බයිකාබනේටවලින් CO₂ පිටකරයි. ඇල්කොහොල සමඟ එස්ටරද LiAlH₄ ඔක්සිහරණයෙන් ප්‍රාථමික ඇල්කොහොලද දෙයි.',
        'RCOOH + NaHCO₃ → RCOONa + H₂O + CO₂ • RCOOH + R′OH ⇌ RCOOR′ + H₂O • 2RCOOH + 2Na → 2RCOONa + H₂ • 2RCOOH + Na₂CO₃ → 2RCOONa + CO₂ + H₂O • RCOOH + 4[H] → RCH₂OH + H₂O',
      ],
      [
        'Replacing the carboxyl OH by chlorine gives an acyl chloride. Water regenerates the acid by nucleophilic acyl substitution.',
        'කාබොක්සිල් OH වෙනුවට Cl දැමීමෙන් ඇසිල් ක්ලෝරයිඩ ලැබේ. ජලය සමඟ නියුක්ලියෝෆිලික ඇසිල් ආදේශයෙන් නැවත අම්ලය ලැබේ.',
        'RCOOH + PCl₅ → RCOCl + POCl₃ + HCl • RCOCl + H₂O → RCOOH + HCl • 3RCOOH + PCl₃ → 3RCOCl + H₃PO₃ • RCOOH + SOCl₂ → RCOCl + SO₂ + HCl • CH₃COCl + H₂O → CH₃COOH + HCl',
      ],
      [
        'Alcohols, phenols and ammonia react with acyl chlorides by addition then elimination. The products are esters or amides.',
        'ඇල්කොහොල, ෆීනෝල හා ඇමෝනියා ඇසිල් ක්ලෝරයිඩ සමඟ ආකලනය හා ඉවත් කිරීමෙන් එස්ටර හෝ ඇමයිඩ දෙයි.',
        'RCOCl + R′OH → RCOOR′ + HCl • RCOCl + 2NH₃ → RCONH₂ + NH₄Cl • CH₃COCl + CH₃OH → CH₃COOCH₃ + HCl • CH₃COCl + C₆H₅OH → CH₃COOC₆H₅ + HCl • CH₃COCl + 2NH₃ → CH₃CONH₂ + NH₄Cl',
      ],
      [
        'Esterification of an acid with an alcohol is reversible. Alkaline ester hydrolysis gives a carboxylate salt and alcohol.',
        'අම්ල හා ඇල්කොහොල අතර එස්ටරීකරණය ප්‍රතිවර්ත්‍යය. ක්ෂාරීය එස්ටර ජල විච්ඡේදනයෙන් කාබොක්සිලේට ලවණය හා ඇල්කොහොලය ලැබේ.',
        'CH₃COOCH₃ + NaOH → CH₃COONa + CH₃OH • CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O • CH₃COOC₂H₅ + OH⁻ → CH₃COO⁻ + C₂H₅OH • CH₃COO⁻ + H⁺ → CH₃COOH',
      ],
      [
        'Esters can undergo two successive Grignard additions. Reduction gives alcohols. Heating an ammonium carboxylate can form an amide.',
        'එස්ටරවලට ග්‍රීඤ්ඤා ආකලන දෙකක් සිදුවිය හැක. ඔක්සිහරණයෙන් ඇල්කොහොල ලැබේ. ඇමෝනියම් කාබොක්සිලේට රත් කළ විට ඇමයිඩ සෑදිය හැක.',
        'RCOOR′ + 4[H] → RCH₂OH + R′OH • RCOONH₄ → RCONH₂ + H₂O • CH₃COOCH₃ + 4[H] → CH₃CH₂OH + CH₃OH • CH₃COOH + NH₃ → CH₃COONH₄ • CH₃COONH₄ → CH₃CONH₂ + H₂O',
      ],
      [
        'Dehydration of a primary amide gives a nitrile. Reduction gives a primary amine. Classify amines by carbon groups on nitrogen.',
        'ප්‍රාථමික ඇමයිඩ විජලනයෙන් නයිට්‍රයිලද ඔක්සිහරණයෙන් ප්‍රාථමික ඇමීනද ලැබේ. N ට බැඳි කාබන් කාණ්ඩ ගණනින් ඇමීන වර්ග කරයි.',
        'RCONH₂ → RCN + H₂O • RNH₂, R₂NH, R₃N • RCONH₂ + 4[H] → RCH₂NH₂ + H₂O • CH₃CONH₂ → CH₃CN + H₂O • CH₃NH₂ (1°), (CH₃)₂NH (2°), (CH₃)₃N (3°)',
      ],
      [
        'Prepare amines by substitution or reduction of nitro compounds, nitriles and amides. Nitrile reduction retains the nitrile carbon.',
        'ආදේශයෙන් හෝ නයිට්‍රෝ සංයෝග, නයිට්‍රයිල හා ඇමයිඩ ඔක්සිහරණයෙන් ඇමීන ලැබේ. නයිට්‍රයිලයේ C ඵලයේ රැඳේ.',
        'RCN + 4[H] → RCH₂NH₂ • C₆H₅NO₂ + 6[H] → C₆H₅NH₂ + 2H₂O • CH₃CH₂Br + 2NH₃ → CH₃CH₂NH₂ + NH₄Br • CH₃CH₂CN + 4[H] → CH₃CH₂CH₂NH₂ • CH₃CONH₂ + 4[H] → CH₃CH₂NH₂ + H₂O',
      ],
      [
        'Amines undergo acylation. Primary aliphatic amines with nitrous acid evolve nitrogen and can form alcohols.',
        'ඇමීන ඇසිලීකරණය වේ. ප්‍රාථමික ඇලිෆැටික ඇමීන නයිට්‍රස් අම්ලය සමඟ N₂ පිට කර ඇල්කොහොල සෑදිය හැක.',
        'RCOCl + 2R′NH₂ → RCONHR′ + R′NH₃Cl • RNH₂ + HNO₂ → ROH + N₂ + H₂O • CH₃COCl + 2CH₃NH₂ → CH₃CONHCH₃ + CH₃NH₃Cl • C₂H₅NH₂ + HNO₂ → C₂H₅OH + N₂ + H₂O',
      ],
      [
        'Compare addition of methylamine to a ketone with hydrazine derivative addition. Both proceed via tetrahedral intermediates and eliminate water.',
        'කීටෝනයකට මෙතිල්ඇමීන හා හයිඩ්‍රසීන් ව්‍යුත්පන්න ආකලන සසඳන්න. දෙකෙහිම චතුස්තලීය අතරමැදියකින් ජලය ඉවත් වේ.',
        '(CH₃)₂CO + CH₃NH₂ ⇌ (CH₃)₂C=NCH₃ + H₂O • (CH₃)₂C(OH)NHCH₃ → (CH₃)₂C=NCH₃ + H₂O • (CH₃)₂CO + H₂NNHAr → (CH₃)₂C=NNHAr + H₂O',
      ],
      [
        'Track both sides of an ester during reduction and the nitrogen atom of an amide during hydrolysis. Acid traps ammonia as ammonium.',
        'එස්ටර ඔක්සිහරණයේ දෙපස කාබන් කාණ්ඩත් ඇමයිඩ ජල විච්ඡේදනයේ N පරමාණුවත් සලකන්න. අම්ලයේ NH₄⁺ ලැබේ.',
        'RCONH₂ + H₃O⁺ → RCOOH + NH₄⁺ • RCONH₂ + OH⁻ → RCOO⁻ + NH₃ • CH₃COOCH₂CH₃ + 4[H] → 2CH₃CH₂OH • CH₃CONH₂ + NaOH → CH₃COONa + NH₃',
      ],
      [
        'An amine lone pair accepts a proton from mineral acids. One sulfate balances two singly charged alkylammonium ions.',
        'ඇමීන එකසර යුගලය ඛනිජ අම්ලයකින් ප්‍රෝටෝනයක් ලබාගනී. සල්ෆේට අයනයකට ඒක ආරෝපිත ඇල්කිල්ඇමෝනියම් අයන දෙකක් අවශ්‍යය.',
        'C₂H₅NH₂ + HCl → C₂H₅NH₃⁺Cl⁻ • 2RNH₂ + H₂SO₄ → (RNH₃)₂SO₄ • C₂H₅NH₃⁺ + OH⁻ → C₂H₅NH₂ + H₂O • R₂NH + HCl → R₂NH₂⁺Cl⁻ • R₃N + HCl → R₃NH⁺Cl⁻',
      ],
    ],
  },
  {
    title: ['Organic nomenclature', 'කාබනික නාමකරණය'],
    unit: 7,
    pages: [
      [
        'Use the highest priority functional group as the IUPAC suffix. Express lower groups by prefixes such as oxo, hydroxy, amino and cyano.',
        'IUPAC නාමයේ ඉහළම ප්‍රමුඛතාව ඇති ක්‍රියාකාරී කාණ්ඩය ප්‍රත්‍යය වේ. අනෙක්වා ඔක්සෝ, හයිඩ්‍රොක්සි, ඇමයිනෝ, සයනෝ වැනි උපසර්ග වේ.',
        '–COOH > –COOR > –COX > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂',
      ],
      [
        'Choose a parent chain containing the principal group and multiple bonds. Number from the end giving the principal group the lowest locant.',
        'ප්‍රධාන කාණ්ඩය හා බහු බන්ධන සහිත මව් දාමය ගන්න. ප්‍රධාන කාණ්ඩයට අඩුම අංකය ලැබෙන අගින් අංක කරන්න.',
        '1–10 • meth, eth, prop, but, pent, hex, hept, oct, non, dec • ane, ene, yne',
      ],
      [
        'List substituents alphabetically. Separate numbers with commas and numbers from words with hyphens. Include carboxyl carbon in chain length.',
        'ආදේශක අකාරාදීව ලියන්න. අංක අතර කොමාද අංක හා වචන අතර කෙටි ඉරිද තබන්න. කාබොක්සිල් C ද දාමයට ගණින්න.',
        'BrCH₂CH₂COCH₂CH₂CH₃ → 1-bromohexan-3-one • HOOC(CH₂)₄CH₃ → hexanoic acid',
      ],
      [
        'Name an ester by the alkyl group on oxygen then the acid-derived alkanoate. Use N for substituents attached to amide nitrogen.',
        'එස්ටරය නම් කිරීමේදී O වෙත බැඳි ඇල්කිල් කාණ්ඩය මුලින්ද පසුව ඇල්කනොඒටයද ලියන්න. ඇමයිඩ N හි ආදේශකවලට N යොදන්න.',
        'CH₃CH₂COOCH₂CH₃ → ethyl propanoate • CH₃CON(CH₃)₂ → N,N-dimethylethanamide',
      ],
      [
        'Practise naming halogenated chains and multiple bonds. Distinguish a one-carbon aldehyde from the corresponding acid by the OH group.',
        'හේලජන සහ බහු බන්ධන සහිත දාම නම් කරන්න. එක් C ඇති ඇල්ඩිහයිඩය හා අම්ලය OH කාණ්ඩයෙන් වෙන්කරන්න.',
        'HC≡C–C≡CH → buta-1,3-diyne • HCHO → methanal • HCOOH → methanoic acid',
      ],
    ],
  },
  {
    title: ['Isomerism', 'සමාවයවිකතාව'],
    unit: 7,
    pages: [
      [
        'Isomers share a molecular formula. Structural isomers differ in connectivity. Chain isomers have different carbon skeletons.',
        'සමාවයවිකවල අණුක සූත්‍රය එකමය. ව්‍යුහ සමාවයවිකවල බැඳීම් රටාව වෙනස්ය. දාම සමාවයවිකවල කාබන් සැකිල්ල වෙනස්ය.',
        'C₅H₁₂ • pentane, 2-methylbutane, 2,2-dimethylpropane',
      ],
      [
        'Position isomers move a group on the same skeleton. Functional isomers contain different functional groups.',
        'පිහිටුම් සමාවයවිකවල එකම සැකිල්ලේ කාණ්ඩයේ ස්ථානය වෙනස්ය. ක්‍රියාකාරී සමාවයවිකවල කාණ්ඩ වර්ගය වෙනස්ය.',
        'CH₃CH₂CH₂Br / CH₃CHBrCH₃ • C₂H₆O → ethanol / methoxymethane',
      ],
      [
        'Stereoisomers have the same connectivity but differ in space. Restricted rotation at C=C gives cis and trans but-2-ene.',
        'අවකාශ සමාවයවිකවල බැඳීම් සමාන වුවත් අවකාශ පිහිටීම වෙනස්ය. C=C වටා භ්‍රමණය සීමිත නිසා බියුට්-2-ඊන් සිස් හා ට්‍රාන්ස් ආකාර දෙකක් ඇත.',
        'cis CH₃ groups together එකම පස • trans opposite විරුද්ධ පස',
      ],
      [
        'Each alkene carbon must have two different groups for geometrical isomerism. Maleic and fumaric acid are the cis and trans pair.',
        'ජ්‍යාමිතික සමාවයවික සඳහා ද්විත්ව බන්ධනයේ එක් එක් C මත වෙනස් කාණ්ඩ දෙකක් තිබිය යුතුය. මැලෙයික් හා ෆියුමරික් අම්ල එවැනි යුගලයකි.',
        'HOOC–CH=CH–COOH • CH₂=CHCH₃ has no cis/trans',
      ],
      [
        'A tetrahedral carbon with four different substituents is a stereogenic centre. Lactic acid has two nonsuperimposable mirror images.',
        'වෙනස් කාණ්ඩ හතරක් බැඳුණු චතුස්තලීය C කිරාල මධ්‍යස්ථානයකි. ලැක්ටික් අම්ලයේ එකිනෙක මත සමපාත කළ නොහැකි දර්පණ ප්‍රතිබිම්බ දෙකකි.',
        'CH₃–C*(H)(OH)–COOH',
      ],
      [
        'Enantiomers rotate plane-polarised light equally in opposite directions. An equimolar racemic mixture has zero net rotation.',
        'ප්‍රකාශ සමාවයවික තල ධ්‍රැවිත ආලෝකය සමාන කෝණවලින් විරුද්ධ දිශාවලට හරවයි. සමමවුල රැසීමික මිශ්‍රණයේ ශුද්ධ භ්‍රමණය ශූන්‍යය.',
        '(+α + −α)/2 = 0°',
      ],
      [
        'Acidity rises as the conjugate base becomes more stable. Electron donation by methyl makes ethanoic acid weaker than methanoic acid.',
        'සංයුග්මක භෂ්මය ස්ථායී වනවිට ආම්ලිකතාව වැඩිවේ. මෙතිල් කාණ්ඩය ඉලෙක්ට්‍රෝන දෙන නිසා එතනොයික් අම්ලය මෙතනොයික් අම්ලයට වඩා දුබලය.',
        'HCOOH > CH₃COOH',
      ],
      [
        'Alkyl groups exert a positive inductive effect. Chlorine withdraws electrons and stabilises chloroacetate, lowering pKa.',
        'ඇල්කිල් කාණ්ඩ ධන ප්‍රේරණ ආචරණයක් දක්වයි. Cl ඉලෙක්ට්‍රෝන ඇද ක්ලෝරොඇසිටේටය ස්ථායී කර pKa අඩු කරයි.',
        'CH₃COOH 4.76 • ClCH₂COOH 2.86',
      ],
      [
        'The negative inductive effect increases with electronegativity and number of halogens but fades with distance from COOH.',
        'හේලජන ගණන හා විද්‍යුත් ඍණතාව වැඩි වනවිට ඍණ ප්‍රේරණය වැඩිවේ. COOH වෙතින් ඈත් වනවිට එය අඩුවේ.',
        'CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > CH₃COOH • FCH₂COOH > ClCH₂COOH',
      ],
      [
        'Phenol is more acidic than an alcohol. Phenoxide delocalises negative charge onto ortho and para positions while alkoxide keeps charge on O.',
        'ෆීනෝල ඇල්කොහොලවලට වඩා ආම්ලිකය. ෆීනොක්සයිඩයේ ඍණ ආරෝපණය ඕතෝ හා පැරා ස්ථානවලට විස්ථානගත වේ. ඇල්කොක්සයිඩයේ එය O මතය.',
        'C₆H₅OH ⇌ C₆H₅O⁻ + H⁺',
      ],
      [
        'Nitro groups at ortho or para stabilise phenoxide by resonance and induction. At meta the effect is mainly inductive.',
        'ඕතෝ හෝ පැරා නයිට්‍රෝ කාණ්ඩය අනුනාදය හා ප්‍රේරණයෙන් ෆීනොක්සයිඩය ස්ථායී කරයි. මෙටා හි ප්‍රධානව ප්‍රේරණය බලපායි.',
        'p-NO₂C₆H₄OH > m-NO₂C₆H₄OH > C₆H₅OH',
      ],
      [
        'Carboxylate spreads charge equally over two oxygen atoms. This stabilises it more effectively than the nonequivalent resonance forms of phenoxide.',
        'කාබොක්සිලේටයේ ආරෝපණය සමාන O දෙකක් මත පැතිරේ. එය ෆීනොක්සයිඩයේ අසමාන අනුනාද ව්‍යුහවලට වඩා ස්ථායී වේ.',
        'RCOOH > C₆H₅OH > ROH',
      ],
      [
        'Basicity measures proton acceptance. Higher electron density on nitrogen usually makes its lone pair more available.',
        'භාෂ්මිකතාව යනු ප්‍රෝටෝනයක් භාරගැනීමේ හැකියාවයි. N මත ඉලෙක්ට්‍රෝන ඝනත්වය වැඩි විට එකසර යුගලය පහසුවෙන් ලබාදිය හැක.',
        'B + H₂O ⇌ BH⁺ + OH⁻ • CH₃NH₂ + H⁺ → CH₃NH₃⁺',
      ],
      [
        'Alkyl groups increase amine basicity by induction. Steric crowding and hydration of the conjugate acid also affect the order in water.',
        'ඇල්කිල් කාණ්ඩ ප්‍රේරණයෙන් ඇමීන භාෂ්මිකතාව වැඩි කරයි. ජලයේදී අවකාශ බාධාව හා සංයුග්මක අම්ලයේ සජලනයද බලපායි.',
        'CH₃NH₂ > NH₃',
      ],
      [
        'In aniline the nitrogen lone pair overlaps with the aromatic π system. It is less available for protonation than in an alkylamine.',
        'ඇනිලීන් N එකසර යුගලය ඇරෝමැටික π පද්ධතිය සමඟ අතිච්ඡාදනය වේ. එය ඇල්කිල්ඇමීනයක මෙන් පහසුවෙන් ප්‍රෝටෝන නොගනී.',
        'RNH₂ > NH₃ > C₆H₅NH₂',
      ],
      [
        'Electron-withdrawing ring substituents lower aniline basicity. In an amide, delocalisation towards the carbonyl leaves nitrogen especially weakly basic.',
        'වළල්ලෙන් ඉලෙක්ට්‍රෝන ඇදගන්නා ආදේශක ඇනිලීන් භාෂ්මිකතාව අඩු කරයි. ඇමයිඩයේ කාබොනයිල් වෙත විස්ථානගත වීම නිසා N ඉතා දුබල භෂ්මයකි.',
        'p-CH₃C₆H₄NH₂ > C₆H₅NH₂ > p-NO₂C₆H₄NH₂',
      ],
    ],
  },
  {
    title: ['Hydrocarbons · alkanes, alkenes and alkynes', 'හයිඩ්‍රොකාබන · ඇල්කේන, ඇල්කීන හා ඇල්කයින'],
    unit: 8,
    pages: [
      [
        'Hydrogenation saturates multiple bonds. A nickel catalyst allows alkenes and alkynes to form alkanes.',
        'හයිඩ්‍රජනීකරණයෙන් බහු බන්ධන සංතෘප්ත වේ. Ni හමුවේ ඇල්කීන හා ඇල්කයින ඇල්කේන බවට හැරේ.',
        'C₂H₄ + H₂ → C₂H₆ • C₂H₂ + 2H₂ → C₂H₆ • CₙH₂ₙ₊₂ • CₙH₂ₙ + H₂ → CₙH₂ₙ₊₂ • CₙH₂ₙ₋₂ + 2H₂ → CₙH₂ₙ₊₂ • CH₃CH=CH₂ + H₂ → CH₃CH₂CH₃',
      ],
      [
        'Decarboxylation removes one carbon. Light initiates radical substitution in methane by splitting chlorine homolytically.',
        'විකාබොක්සිලීකරණයෙන් C එකක් ඉවත් වේ. ආලෝකයෙන් Cl₂ සමවිච්ඡේදනය වී මීතේන් මුක්ත ඛණ්ඩක ආදේශය ඇරඹේ.',
        'CH₃COONa + NaOH → CH₄ + Na₂CO₃ • Cl₂ → 2Cl• • RCOONa + NaOH → RH + Na₂CO₃ • CH₃CH₂COONa + NaOH → C₂H₆ + Na₂CO₃ • CH₄ + Cl₂ → CH₃Cl + HCl',
      ],
      [
        'Chain propagation regenerates radicals. Further substitution replaces additional H atoms. Radical combination terminates a chain.',
        'දාම ප්‍රචාරණයේදී ඛණ්ඩක නැවත සෑදේ. තවදුරටත් H ආදේශ වේ. ඛණ්ඩක එක්වීමෙන් දාමය අවසන් වේ.',
        'Cl• + CH₄ → HCl + CH₃• • CH₃• + Cl₂ → CH₃Cl + Cl• • CH₂Cl₂ → CHCl₃ → CCl₄ • Cl• + Cl• → Cl₂ • CH₃• + Cl• → CH₃Cl • CH₃• + CH₃• → C₂H₆ • CH₃Cl + Cl₂ → CH₂Cl₂ + HCl • CH₂Cl₂ + Cl₂ → CHCl₃ + HCl • CHCl₃ + Cl₂ → CCl₄ + HCl',
      ],
      [
        'Produce an alkene by eliminating HX from a haloalkane or water from an alcohol. A hydrogen is removed from a neighbouring carbon. With 2-bromobutane the base can remove H from C1 or C3. But-2-ene is usually the major product with alcoholic KOH.',
        'හේලොඇල්කේනයෙන් HX හෝ ඇල්කොහොලයෙන් ජලය ඉවත් කර ඇල්කීන ලැබේ. H ඉවත් වන්නේ යාබද C එකකිනි. 2-බ්‍රෝමොබියුටේන්හි C1 හෝ C3 වෙතින් H ඉවත් කළ හැක. ඇල්කොහොලීය KOH සමග සාමාන්‍යයෙන් ප්‍රධාන ඵලය බියුට්-2-ඊන් වේ.',
        'CH₃CH₂Br + KOH(alc) → CH₂=CH₂ + KBr + H₂O • CH₃CHBrCH₂CH₃ + KOH → CH₃CH=CHCH₃ + KBr + H₂O • CH₃CHBrCH₂CH₃ + KOH → CH₂=CHCH₂CH₃ + KBr + H₂O',
      ],
      [
        'Alcohol dehydration usually becomes easier from primary to tertiary as carbocation stability rises. Hydrogenation reverses unsaturation.',
        'කාබොකැටායන ස්ථායීතාව වැඩි නිසා ප්‍රාථමික සිට තෘතීයික දක්වා ඇල්කොහොල විජලනය පහසු වේ. හයිඩ්‍රජනීකරණයෙන් අසංතෘප්තතාව නැතිවේ.',
        'CH₃CH₂OH → CH₂=CH₂ + H₂O • CH₃CH(OH)CH₃ → CH₃CH=CH₂ + H₂O • (CH₃)₃COH → (CH₃)₂C=CH₂ + H₂O • 3° > 2° > 1°',
      ],
      [
        'For electrophilic HX addition, protonation usually produces the more stable carbocation. Halide attack gives the Markovnikov product.',
        'HX ඉලෙක්ට්‍රෝෆිලික ආකලනයේදී වඩා ස්ථායී කාබොකැටායනය සෑදී හේලයිඩය එක්වීමෙන් මාකොව්නිකොව් ඵලය ලැබේ.',
        'CH₃CH=CH₂ + HBr → CH₃CHBrCH₃ • CH₃CH=CH₂ + H⁺ → CH₃CH⁺CH₃ • CH₃CH⁺CH₃ + Br⁻ → CH₃CHBrCH₃ • CH₃CH⁺CH₃ > CH₃CH₂CH₂⁺',
      ],
      [
        'An alkene polarises bromine. A bridged bromonium ion forms and bromide attacks from the opposite face, removing the bromine colour.',
        'ඇල්කීනය Br₂ ධ්‍රැවණය කරයි. බ්‍රෝමෝනියම් පාලමක් සෑදී විරුද්ධ පසින් Br⁻ එක්වේ. බ්‍රෝමීන් වර්ණය නැතිවේ.',
        'CH₂=CH₂ + Br₂ → BrCH₂CH₂Br • CH₃CH=CH₂ + Br₂ → CH₃CHBrCH₂Br • CₙH₂ₙ + Br₂ → CₙH₂ₙBr₂',
      ],
      [
        'In bromine water, water competes with bromide to form a bromohydrin. Sulfuric acid adds across a double bond to form an alkyl hydrogen sulfate.',
        'බ්‍රෝමීන් ජලයේ ජලයද එක්වී බ්‍රෝමොහයිඩ්‍රින් ලැබේ. සල්ෆියුරික් අම්ල ආකලනයෙන් ඇල්කිල් හයිඩ්‍රජන් සල්ෆේට ලැබේ.',
        'CH₂=CH₂ + HOBr → HOCH₂CH₂Br • C₂H₄ + H₂SO₄ → C₂H₅HSO₄ • CH₃CH=CH₂ + HOBr → CH₃CH(OH)CH₂Br • C₂H₅HSO₄ + H₂O → C₂H₅OH + H₂SO₄',
      ],
      [
        'Acid hydration of propene gives propan-2-ol. Mild permanganate gives a vicinal diol. Strong oxidation cleaves the double bond.',
        'ප්‍රොපීන් ආම්ලික සජලනයෙන් ප්‍රොපන්-2-ඔල් ලැබේ. මෘදු පර්මැංගනේට ඔක්සිකරණයෙන් යාබද OH දෙකක් ලැබේ. ප්‍රබල ඔක්සිකරණයෙන් C=C බිඳේ.',
        'CH₃CH=CH₂ + [O] + H₂O → CH₃CH(OH)CH₂OH • RCH=CHR′ + 4[O] → RCOOH + R′COOH • CH₃CH=CH₂ + H₂O → CH₃CH(OH)CH₃ • CH₃CH=CH₂ + 5[O] → CH₃COOH + CO₂ + H₂O • (CH₃)₂C=CH₂ + 4[O] → (CH₃)₂CO + CO₂ + H₂O',
      ],
      [
        'Double elimination from a dihalide gives an alkyne. Calcium carbide hydrolysis yields ethyne. Partial hydrogenation stops at the alkene.',
        'ඩයිහේලයිඩයෙන් HX දෙකක් ඉවත් වී ඇල්කයිනයක් ලැබේ. CaC₂ ජල විච්ඡේදනයෙන් එතයින් ලැබේ. අර්ධ හයිඩ්‍රජනීකරණයෙන් ඇල්කීන ලැබේ.',
        'CaC₂ + 2H₂O → HC≡CH + Ca(OH)₂ • HC≡CH → CH₂=CH₂ → CH₃CH₃ • BrCH₂CH₂Br → CH₂=CHBr → HC≡CH • HC≡CH + H₂ → CH₂=CH₂ • CH₂=CH₂ + H₂ → CH₃CH₃',
      ],
      [
        'Alkynes can add two equivalents of HX or halogen. Hydration gives an enol that tautomerises to a carbonyl compound.',
        'ඇල්කයිනයකට HX හෝ හේලජන මවුල දෙකක් එක්විය හැක. සජලනයේ එනෝලය කාබොනයිල් සංයෝගයකට හැරේ.',
        'HC≡CH → CH₂=CHOH → CH₃CHO • CH₃C≡CH + H₂O → CH₃COCH₃ • HC≡CH + HCl → CH₂=CHCl • CH₂=CHCl + HCl → CH₃CHCl₂ • HC≡CH + 2Br₂ → CHBr₂CHBr₂ • HC≡CH + H₂O → CH₃CHO',
      ],
      [
        'Terminal alkyne hydrogen is more acidic than alkene or alkane hydrogen because sp carbon stabilises the conjugate base.',
        'sp කාබන් සංයුග්මක භෂ්මය ස්ථායී කරන නිසා අග්‍ර ඇල්කයින H ඇල්කීන හා ඇල්කේන H ට වඩා ආම්ලිකය.',
        'sp 50% s > sp² 33% > sp³ 25% • RC≡CH ⇌ RC≡C⁻ + H⁺ • RC≡CH + NH₂⁻ → RC≡C⁻ + NH₃ • RC≡C⁻ + CH₃Br → RC≡CCH₃ + Br⁻ • HC≡CH > H₂C=CH₂ > CH₃CH₃',
      ],
      [
        'Classify alkyl halides by the number of carbon neighbours at the halogen-bearing carbon. They form from alcohols or alkenes.',
        'හේලජනය බැඳුණු C ට යාබද C ගණනින් ඇල්කිල් හේලයිඩ වර්ග කරයි. ඇල්කොහොල හා ඇල්කීනවලින් ඒවා ලැබේ.',
        'RCH₂X • R₂CHX • R₃CX • ROH + HX → RX + H₂O • CH₃CH₂Cl (1°) • (CH₃)₂CHCl (2°) • (CH₃)₃CCl (3°) • CH₂=CH₂ + HBr → CH₃CH₂Br',
      ],
      [
        'The polar C–X bond leaves carbon electron deficient. Nucleophiles donate a pair there. Iodide leaves more easily than fluoride.',
        'ධ්‍රැවීය C–X හි C ඉලෙක්ට්‍රෝන ඌනය. නියුක්ලියෝෆයිල එයට යුගලයක් දෙයි. F⁻ ට වඩා I⁻ පහසුවෙන් ඉවත් වේ.',
        'R–I > R–Br > R–Cl > R–F • Nu⁻ + R–X → R–Nu + X⁻ • Cδ⁺–Xδ⁻ • I⁻ > Br⁻ > Cl⁻ > F⁻',
      ],
      [
        'Alkyl groups stabilise carbocations by electron donation. Allylic and benzylic carbocations also spread charge by resonance.',
        'ඇල්කිල් කාණ්ඩ ඉලෙක්ට්‍රෝන දී කාබොකැටායන ස්ථායී කරයි. ඇලිලික් හා බෙන්සිලික් අයනවල අනුනාදයෙන් ආරෝපණය පැතිරේ.',
        '3° > 2° > 1° > CH₃⁺ • CH₂=CH–CH₂⁺ ↔ ⁺CH₂–CH=CH₂ • (CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃CH₂⁺ > CH₃⁺ • C₆H₅–CH₂⁺',
      ],
      [
        'Aqueous hydroxide replaces halide. Primary substrates favour one-step SN2 attack, tertiary substrates often ionise first by SN1.',
        'ජලීය OH⁻ හේලයිඩය ආදේශ කරයි. ප්‍රාථමික සංයෝග එක පියවරක SN2 ද තෘතීයික සංයෝග මුලින් අයනීකරණය වන SN1 ද ප්‍රිය කරයි.',
        'C₂H₅Br + OH⁻ → C₂H₅OH + Br⁻ • (CH₃)₃CBr → (CH₃)₃C⁺ + Br⁻ • (CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH • v₁ = k[RX] • v₂ = k[RX][OH⁻]',
      ],
      [
        'Cyanide substitution extends the carbon chain by one. Nitrile hydrolysis gives an acid, reduction gives an amine.',
        'සයනයිඩ ආදේශයෙන් දාමයට C එකක් එක්වේ. නයිට්‍රයිල ජල විච්ඡේදනයෙන් අම්ලද ඔක්සිහරණයෙන් ඇමීනද ලැබේ.',
        'CH₃CH₂Br → CH₃CH₂CN → CH₃CH₂COOH • C₂H₅Br + CN⁻ → C₂H₅CN + Br⁻ • C₂H₅CN + 2H₂O + H⁺ → C₂H₅COOH + NH₄⁺ • C₂H₅CN + 4[H] → C₂H₅CH₂NH₂',
      ],
      [
        'Ammonia attacks a haloalkane giving an alkylammonium ion. A second ammonia molecule removes a proton.',
        'ඇමෝනියා හේලොඇල්කේනයට පහර දී ඇල්කිල්ඇමෝනියම් අයනයක් දෙයි. දෙවන ඇමෝනියා අණුව ප්‍රෝටෝනයක් ඉවත් කරයි.',
        'RBr + 2NH₃ → RNH₂ + NH₄Br • RBr + NH₃ → RNH₃⁺ + Br⁻ • RNH₃⁺ + NH₃ ⇌ RNH₂ + NH₄⁺',
      ],
      [
        'Further alkylation gives secondary and tertiary amines then quaternary ammonium salts. Alkoxides give ethers by substitution.',
        'තවදුරටත් ඇල්කිලීකරණයෙන් ද්විතීයික හා තෘතීයික ඇමීනද පසුව චතුර්ථක ඇමෝනියම් ලවණද ලැබේ. ඇල්කොක්සයිඩ ආදේශයෙන් ඊතර ලැබේ.',
        'RNH₂ → R₂NH → R₃N → R₄N⁺ • R′O⁻ + RBr → R′OR + Br⁻ • R₃N + RBr → R₄N⁺Br⁻ • C₂H₅ONa + CH₃Br → C₂H₅OCH₃ + NaBr',
      ],
      [
        'Grignard reagents have nucleophilic carbon bonded to magnesium. Water protonates the carbon and destroys the reagent.',
        'ග්‍රීඤ්ඤා ප්‍රතිකාරකයේ Mg ට බැඳි C නියුක්ලියෝෆිලිකය. ජලය C ට ප්‍රෝටෝනයක් දී ප්‍රතිකාරකය විනාශ කරයි.',
        'RX + Mg → RMgX • RMgX + H₂O → RH + Mg(OH)X • CH₃Br + Mg → CH₃MgBr • CH₃MgBr + H₂O → CH₄ + Mg(OH)Br • RMgX + R′OH → RH + R′OMgX',
      ],
      [
        'Addition to methanal, another aldehyde or a ketone followed by hydrolysis gives a primary, secondary or tertiary alcohol respectively.',
        'මෙතනැල්, වෙනත් ඇල්ඩිහයිඩ හෝ කීටෝන වෙත ආකලනයෙන් පසු ජල විච්ඡේදනයෙන් පිළිවෙළින් ප්‍රාථමික, ද්විතීයික හෝ තෘතීයික ඇල්කොහොල ලැබේ.',
        'HCHO + RMgX → RCH₂OMgX → RCH₂OH • R′CHO → R′CH(OH)R • R′COR″ → R′C(OH)(R)R″ • HCHO + CH₃MgBr → CH₃CH₂OMgBr → CH₃CH₂OH • CH₃CHO + CH₃MgBr → (CH₃)₂CHOMgBr → (CH₃)₂CHOH • CH₃COCH₃ + CH₃MgBr → (CH₃)₃COMgBr → (CH₃)₃COH',
      ],
      [
        'Addition to carbon dioxide followed by acid gives one extra carbon as COOH. Ester reactions can introduce two identical carbon groups.',
        'CO₂ සමඟ ආකලනය කර ආම්ලික කළ විට COOH ලෙස අමතර C එකක් ලැබේ. එස්ටර ප්‍රතික්‍රියාවෙන් එකම කාබන් කාණ්ඩ දෙකක් එක්විය හැක.',
        'C₂H₅MgBr + CO₂ → C₂H₅COOMgBr → C₂H₅COOH • CH₃COOC₂H₅ + CH₃MgBr → CH₃COCH₃ + C₂H₅OMgBr • CH₃COCH₃ + CH₃MgBr → (CH₃)₃COMgBr • (CH₃)₃COMgBr + H₂O → (CH₃)₃COH + Mg(OH)Br',
      ],
      [
        'Classify alcohols at the OH-bearing carbon. Hydration, substitution, Grignard addition and carbonyl reduction all produce alcohols.',
        'OH බැඳි C අනුව ඇල්කොහොල වර්ග කරයි. සජලනය, ආදේශය, ග්‍රීඤ්ඤා ආකලනය හා කාබොනයිල් ඔක්සිහරණයෙන් ඒවා ලැබේ.',
        'RCHO + 2[H] → RCH₂OH • R₂CO + 2[H] → R₂CHOH • CH₃CHO + 2[H] → CH₃CH₂OH • (CH₃)₂CO + 2[H] → (CH₃)₂CHOH • RCOOH + 4[H] → RCH₂OH + H₂O',
      ],
      [
        'Alcohols are weak acids. Sodium displaces the hydroxyl hydrogen but aqueous sodium hydroxide does not convert them quantitatively to alkoxides.',
        'ඇල්කොහොල දුබල අම්ලය. Na මගින් OH හි H විස්ථාපනය වේ. ජලීය NaOH මගින් සම්පූර්ණයෙන් ඇල්කොක්සයිඩ බවට නොහැරේ.',
        '2ROH + 2Na → 2RONa + H₂ • 2CH₃OH + 2Na → 2CH₃ONa + H₂ • 2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂ • n(H₂) = ½n(ROH)',
      ],
      [
        'Esterification breaks the alcohol O–H bond. Substitution breaks C–O. More substituted alcohols generally ionise more readily.',
        'එස්ටරීකරණයෙන් ඇල්කොහොලයේ O–H බිඳේ. ආදේශයේදී C–O බිඳේ. වැඩි ආදේශනයක් ඇති ඇල්කොහොල පහසුවෙන් අයනීකරණය වේ.',
        'RCOCl + R′OH → RCOOR′ + HCl • CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O • C₂H₅OH + HBr → C₂H₅Br + H₂O • C₂H₅OH + PCl₅ → C₂H₅Cl + POCl₃ + HCl',
      ],
      [
        'The Lucas test compares cloudiness from insoluble chlorides. Tertiary alcohols turn cloudy fastest. Primary and secondary alcohol oxidation products differ.',
        'ලූකස් පරීක්ෂාවේ අදියවන ක්ලෝරයිඩ නිසා ඇති වලාකුළු ස්වභාවය තෘතීයික ඇල්කොහොලවල ඉක්මනින්ම ලැබේ. ඔක්සිකරණ ඵලද වර්ගය අනුව වෙනස්ය.',
        'RCH₂OH → RCHO → RCOOH • R₂CHOH + [O] → R₂CO + H₂O • (CH₃)₃COH + HCl → (CH₃)₃CCl + H₂O • RCH₂OH + [O] → RCHO + H₂O • RCHO + [O] → RCOOH',
      ],
      [
        'Conversion maps connect alkenes, halides, alcohols and acids. Decide whether a step changes the carbon count before selecting a route. Remove ethanal as it forms to limit further oxidation. For ethanoic acid allow oxidation to continue.',
        'ඇල්කීන, හේලයිඩ, ඇල්කොහොල හා අම්ල පරිවර්තනවලදී C ගණන වෙනස් වේදැයි මුලින් බලන්න. එතනැල් සෑදෙන විටම වෙන් කිරීමෙන් තවදුරටත් ඔක්සිකරණය සීමා වේ. එතනොයික් අම්ලය සඳහා ඔක්සිකරණය දිගටම සිදුවීමට ඉඩ දෙයි.',
        'CH₂=CH₂ → CH₃CH₂Br → CH₃CH₂OH → CH₃CHO → CH₃COOH • 1. HBr • 2. KOH(aq) • 3. [O], K₂Cr₂O₇/H⁺ • 4. [O], K₂Cr₂O₇/H⁺',
      ],
      [
        'To extend a chain and make a primary amine, use the nitrile route. To extend it and make an alcohol, consider methanal addition.',
        'දාමය දිගු කර ප්‍රාථමික ඇමීනයක් සඳහා නයිට්‍රයිල මාර්ගයද ඇල්කොහොලයක් සඳහා මෙතනැල් ආකලනයද සලකන්න.',
        'C₂H₅Br → C₂H₅CN → C₃H₇NH₂ • C₂H₅Br → C₂H₅MgBr → CH₃CH₂CH₂OH • C₂H₅CN + 4[H] → C₃H₇NH₂ • C₂H₅MgBr + HCHO → CH₃CH₂CH₂OMgBr • CH₃CH₂CH₂OMgBr + H₂O → CH₃CH₂CH₂OH + Mg(OH)Br',
      ],
    ],
  },
  {
    title: ['Benzene and derivatives', 'බෙන්සීන් හා එහි ව්‍යුත්පන්න'],
    unit: 8,
    pages: [
      [
        'Benzene is a six-carbon ring. The two Kekulé drawings represent one delocalised structure, with equivalent carbon–carbon bonds. Replacing one ring H always gives the same monosubstituted product. Two identical substituents give three positional isomers.',
        'බෙන්සීන් කාබන් හයක වළල්ලකි. කෙකුලේ රූප දෙක සමාන C–C බන්ධන ඇති එකම විස්ථානගත ව්‍යුහය නිරූපණය කරයි. වළල්ලේ ඕනෑම H එකක් ආදේශ කළ විට එකම ඵලය ලැබේ. සමාන ආදේශක දෙකකින් පිහිටුම් සමාවයවික තුනක් ලැබේ.',
        'C₆H₆ • C–C ≈ 139 pm • C–C 154 pm > C₆H₆ 139 pm > C=C 134 pm',
      ],
      [
        'Hydrogenation releases less heat than predicted for three independent double bonds. The difference measures aromatic stabilisation.',
        'ස්වාධීන ද්විත්ව බන්ධන තුනකට අපේක්ෂිත තාපයට වඩා අඩු තාපයක් හයිඩ්‍රජනීකරණයේදී පිටවේ. වෙනස ඇරෝමැටික ස්ථායීකරණයයි.',
        '3 × 120 − 208 ≈ 152 kJ mol⁻¹ • C₆H₁₀ + H₂ → C₆H₁₂, ΔH ≈ −120 kJ mol⁻¹ • C₆H₆ + 3H₂ → C₆H₁₂, ΔH ≈ −208 kJ mol⁻¹ • −208 − (−360) = +152 kJ mol⁻¹',
      ],
      [
        'Each sp² carbon forms three coplanar σ bonds. Its remaining unhybridised p orbital is perpendicular to the ring. Count each shared carbon–carbon σ bond once. There are six p orbitals, each contributing one electron.',
        'එක් sp² කාබන් පරමාණුවක් එකම තලයේ σ බන්ධන තුනක් සාදයි. ඉතිරි මුහුම් නොවූ p කාක්ෂිකය වළල්ලට ලම්බකය. කාබන් දෙකක් අතර පොදු σ බන්ධනය එක්වරක් ගණින්න. p කාක්ෂික හයෙන් එක බැගින් ඉලෙක්ට්‍රෝන හයක් ලැබේ.',
        '∠CCC = 120° • 6 C–C σ + 6 C–H σ • 6 × 3 = 18 • (18 − 6)/2 = 6 • 12σ, 6π e⁻',
      ],
      [
        'Sideways overlap of six p orbitals spreads six π electrons above and below the plane. All six ring positions are equivalent.',
        'p කාක්ෂික හයක පාර්ශ්වික අතිච්ඡාදනයෙන් π ඉලෙක්ට්‍රෝන හය තලයට ඉහළ හා පහළ පැතිරේ. ස්ථාන හය සමානය.',
        'C₆H₆ + X₂ → C₆H₅X + HX • C₆H₆ + Br₂ → C₆H₅Br + HBr (FeBr₃) • C₆H₆ + Cl₂ → C₆H₅Cl + HCl (FeCl₃)',
      ],
      [
        'Electrophilic aromatic substitution gives a resonance-stabilised positive intermediate. Proton loss restores aromaticity. The carbon bearing E and H temporarily has four σ bonds. The electrons of the broken C–H bond return to the ring.',
        'ඉලෙක්ට්‍රෝෆිලික ඇරෝමැටික ආදේශයෙන් අනුනාද ස්ථායී ධන අතරමැදියක් ලැබේ. ප්‍රෝටෝනයක් ඉවත් වීමෙන් ඇරෝමැටිකතාව නැවත ලැබේ. E හා H දරන කාබන් මත තාවකාලිකව σ බන්ධන හතරකි. බිඳෙන C–H බන්ධනයේ ඉලෙක්ට්‍රෝන නැවත වළල්ලට එක්වේ.',
        'C₆H₆ + E⁺ → [C₆H₆E]⁺ → C₆H₅E + H⁺ • [C₆H₆E]⁺ + AlCl₄⁻ → C₆H₅E + HCl + AlCl₃',
      ],
      [
        'The nitronium ion is the electrophile in nitration. A Lewis acid polarises chlorine for ring chlorination.',
        'නයිට්‍රීකරණයේ ඉලෙක්ට්‍රෝෆයිලය නයිට්‍රෝනියම් අයනයයි. වළලු ක්ලෝරීනීකරණයට ලුවිස් අම්ලය Cl₂ ධ්‍රැවණය කරයි.',
        'NO₂⁺ • C₆H₆ + Cl₂ → C₆H₅Cl + HCl • HNO₃ + H₂SO₄ ⇌ NO₂⁺ + HSO₄⁻ + H₂O • C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O',
      ],
      [
        'Friedel–Crafts alkylation introduces an alkyl group. Acylation introduces a carbonyl-containing group via an acylium ion.',
        'ෆ්‍රීඩල් ක්‍රාෆ්ට්ස් ඇල්කිලීකරණයෙන් ඇල්කිල් කාණ්ඩයක්ද ඇසිලීකරණයෙන් ඇසිලියම් අයනය හරහා කාබොනයිල් සහිත කාණ්ඩයක්ද එක්වේ.',
        'C₆H₆ + RCl → C₆H₅R + HCl • C₆H₆ + RCO⁺ → C₆H₅COR + H⁺ • RCOCl + AlCl₃ → RCO⁺ + AlCl₄⁻ • C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl • C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl',
      ],
      [
        'Distinguish ring substitution from benzylic side-chain substitution. Strong side-chain oxidation gives benzoic acid when a benzylic H is present. Light promotes radical substitution on the side chain. A Lewis acid favours substitution on the ring.',
        'වළල්ලේ හා බෙන්සිලික පාර්ශ්ව දාමයේ ආදේශ වෙන්කරන්න. බෙන්සිලික H ඇති දාමයක් ප්‍රබලව ඔක්සිකරණයෙන් බෙන්සොයික් අම්ලය ලැබේ. ආලෝකයෙන් පැති දාමයේ මුක්ත ඛණ්ඩක ආදේශය සිදුවේ. ලුවිස් අම්ලයක් වළල්ලේ ආදේශයට හිතකරය.',
        'C₆H₅CH₃ + Cl₂ → C₆H₅CH₂Cl + HCl • C₆H₅CH₃ + 3[O] → C₆H₅COOH + H₂O • C₆H₅CH₃ + Cl₂ → CH₃C₆H₄Cl + HCl (FeCl₃) • C₆H₅CH₂Cl → C₆H₅CHCl₂ → C₆H₅CCl₃',
      ],
      [
        'Addition destroys aromaticity. Existing ring substituents determine the rate and preferred position of further substitution.',
        'ආකලනයෙන් ඇරෝමැටිකතාව නැතිවේ. වළල්ලේ ඇති ආදේශක අනුව ඊළඟ ආදේශයේ වේගය හා ස්ථානය තීරණය වේ.',
        'C₆H₆ + 3H₂ → C₆H₁₂ • ortho 2,6 • meta 3,5 • para 4 • 1,2 = o • 1,3 = m • 1,4 = p',
      ],
      [
        'Amino and hydroxyl groups donate a lone pair to the π system, increasing electron density mainly at ortho and para.',
        'ඇමයිනෝ හා හයිඩ්‍රොක්සි කාණ්ඩ එකසර යුගලයක් π පද්ධතියට දෙයි. ඕතෝ හා පැරා ස්ථානවල ඉලෙක්ට්‍රෝන ඝනත්වය වැඩිවේ.',
        '–NH₂, –OH, –OR • –NH₂, –OH, –OR, –CH₃ ⇒ 2, 4, 6 • C₆H₅CH₃ → 2-NO₂C₆H₄CH₃ / 4-NO₂C₆H₄CH₃',
      ],
      [
        'Halogens withdraw inductively but donate by resonance, deactivating the ring while directing ortho and para. Nitro directs meta.',
        'හේලජන ප්‍රේරණයෙන් ඉලෙක්ට්‍රෝන ඇද අනුනාදයෙන් ලබාදෙයි. වළල්ල අක්‍රිය කළද ඕතෝ හා පැරා වෙත යොමු කරයි. නයිට්‍රෝ මෙටා වෙත යොමු කරයි.',
        '–F, –Cl, –Br, –I • –NO₂, –CHO, –COOH • –F, –Cl, –Br, –I ⇒ 2, 4, 6 • –NO₂, –CHO, –COOH, –COR, –CN, –SO₃H ⇒ 3, 5',
      ],
      [
        'Phenol has OH directly bonded to aromatic carbon. Delocalisation gives the C–O bond partial double character.',
        'ෆීනෝලයේ OH සෘජුව ඇරෝමැටික C වෙත බැඳේ. විස්ථානගත වීමෙන් C–O ට අර්ධ ද්විත්ව බන්ධන ස්වභාවයක් ලැබේ.',
        'C₆H₅OH ≠ C₆H₅CH₂OH • C₆H₅–OH phenol ෆීනෝල් • C₆H₅–CH₂–OH benzyl alcohol බෙන්සිල් ඇල්කොහොලය • C₆H₅–O–CH₃ methoxybenzene මෙතොක්සිබෙන්සීන්',
      ],
      [
        'Phenol forms phenoxide with sodium or sodium hydroxide but is too weak an acid to liberate CO₂ from bicarbonate.',
        'ෆීනෝල Na හා NaOH සමඟ ෆීනොක්සයිඩ දෙයි. බයිකාබනේටයෙන් CO₂ පිට කිරීමට තරම් ප්‍රබල අම්ලයක් නොවේ.',
        'C₆H₅OH + NaOH → C₆H₅ONa + H₂O • 2C₆H₅OH + 2Na → 2C₆H₅ONa + H₂ • C₆H₅O⁻ + H⁺ → C₆H₅OH • C₆H₅O⁻ + CO₂ + H₂O → C₆H₅OH + HCO₃⁻',
      ],
      [
        'Phenoxide undergoes O-alkylation and acylation. The activated phenol ring decolourises bromine water and gives a white precipitate.',
        'ෆීනොක්සයිඩයේ O ඇල්කිලීකරණය හා ඇසිලීකරණය වේ. සක්‍රිය ෆීනෝල වළල්ල බ්‍රෝමීන් ජලය අවර්ණ කර සුදු අවක්ෂේපයක් දෙයි.',
        'C₆H₅OH + 3Br₂ → 2,4,6-C₆H₂Br₃OH + 3HBr • C₆H₅ONa + CH₃I → C₆H₅OCH₃ + NaI • C₆H₅ONa + CH₃COCl → CH₃COOC₆H₅ + NaCl',
      ],
      [
        'Aniline is a weak base. Its amino group strongly activates the ring. Bromine water gives white tribromoaniline.',
        'ඇනිලීන් දුබල භෂ්මයකි. ඇමයිනෝ කාණ්ඩය වළල්ල දැඩිව සක්‍රිය කරයි. බ්‍රෝමීන් ජලයෙන් සුදු ට්‍රයිබ්‍රෝමෝඇනිලීන් ලැබේ.',
        'C₆H₅NH₂ + H⁺ ⇌ C₆H₅NH₃⁺ • C₆H₅NH₂ + 3Br₂ → 2,4,6-C₆H₂Br₃NH₂ + 3HBr • C₆H₅NH₃⁺ + OH⁻ → C₆H₅NH₂ + H₂O',
      ],
      [
        'Diazotisation converts aromatic primary amines to diazonium ions. Replacement of the diazonium group can give phenol or a halobenzene with nitrogen loss.',
        'ඩයසෝකරණයෙන් ඇරෝමැටික ප්‍රාථමික ඇමීන ඩයසෝනියම් අයන වේ. ආදේශයෙන් N₂ පිටවී ෆීනෝල හෝ හේලොබෙන්සීන් ලැබේ.',
        'C₆H₅N₂⁺ + H₂O → C₆H₅OH + N₂ + H⁺ • C₆H₅NH₂ + HNO₂ + H⁺ → C₆H₅N₂⁺ + 2H₂O • C₆H₅N₂⁺ + I⁻ → C₆H₅I + N₂',
      ],
      [
        'Azo coupling links a diazonium ion with an activated aromatic ring. Conjugation across the azo group produces coloured dyes. Coupling occurs mainly para to the OH group if this position is free. Both nitrogen atoms are retained.',
        'ඇසෝ යුග්මනයෙන් ඩයසෝනියම් අයනය සක්‍රිය ඇරෝමැටික වළල්ලකට බැඳේ. ඇසෝ කාණ්ඩය හරහා සංයුග්මනයෙන් වර්ණවත් සායම් ලැබේ. OH කාණ්ඩයට පැරා පිහිටීම හිස් නම් ප්‍රධාන වශයෙන් එතැන යුග්මනය වේ. නයිට්‍රජන් දෙකම ඵලයේ රැඳේ.',
        'C₆H₅–N=N–C₆H₄–OH • C₆H₅N₂⁺ + C₆H₅OH → C₆H₅–N=N–C₆H₄–OH + H⁺',
      ],
      [
        'Compare aromatic and aliphatic substitution. Chlorobenzene resists ordinary hydrolysis because its C–Cl bond has partial double character.',
        'ඇරෝමැටික හා ඇලිෆැටික ආදේශ සසඳන්න. ක්ලෝරොබෙන්සීන් C–Cl බන්ධනයේ අර්ධ ද්විත්ව ස්වභාවය නිසා සාමාන්‍ය ජල විච්ඡේදනය අපහසුය.',
        'C₆H₅Cl • C₆H₅CH₂Cl • C₆H₅CH₂Cl + OH⁻ → C₆H₅CH₂OH + Cl⁻ • C₆H₅CH₂Cl + 2NH₃ → C₆H₅CH₂NH₂ + NH₄Cl',
      ],
    ],
  },
  {
    title: ['Alkyl halides, Grignard reagents and alcohols', 'ඇල්කිල් හේලයිඩ, ග්‍රීඤ්ඤා ප්‍රතිකාරක හා ඇල්කොහොල'],
    unit: 8,
    pages: [
      [
        'In a haloalkane the halogen is attached to saturated carbon. Replace an alcohol OH with a halogen or add HX across an alkene.',
        'හේලොඇල්කේනයේ හේලජනය සංතෘප්ත C වෙත බැඳේ. ඇල්කොහොල OH ආදේශයෙන් හෝ ඇල්කීනයට HX ආකලනයෙන් එය ලැබේ.',
        'C₂H₅OH + HBr → C₂H₅Br + H₂O • CH₂=CH₂ + HBr → C₂H₅Br • CH₃CH=CH₂ + HCl → CH₃CHClCH₃ • ROH + PCl₅ → RCl + POCl₃ + HCl',
      ],
      [
        'Elimination competes with substitution. A weaker carbon–halogen bond usually makes displacement easier. Aqueous hydroxide favours substitution in bromoethane. Hot alcoholic alkali favours elimination.',
        'ඉවත් කිරීම හා ආදේශය තරගකාරීය. දුර්වල කාබන් හේලජන බන්ධනය පහසුවෙන් විස්ථාපනය වේ. බ්‍රෝමොඑතේන් සමග ජලීය හයිඩ්‍රොක්සයිඩය ආදේශයටත් උණු ඇල්කොහොලීය ක්ෂාරය ඉවත් කිරීමටත් හිතකරය.',
        'C–F > C–Cl > C–Br > C–I (bond strength බන්ධන ප්‍රබලතාව) • CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻ • CH₃CH₂Br + OH⁻ → CH₂=CH₂ + Br⁻ + H₂O',
      ],
      [
        'Count alkyl groups on the positive carbon. Electron donation stabilises tertiary carbocations most. Allyl cations also have resonance.',
        'ධන C ට බැඳුණු ඇල්කිල් කාණ්ඩ ගණින්න. ඉලෙක්ට්‍රෝන දීමෙන් තෘතීයික කාබොකැටායන වඩාත් ස්ථායී වේ. ඇලිල් අයනයට අනුනාදයද ඇත.',
        '(CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃CH₂⁺ > CH₃⁺ • CH₂=CH–CH₂⁺ ↔ ⁺CH₂–CH=CH₂ • CH₂=CH–CH₂Br → CH₂=CH–CH₂⁺ + Br⁻',
      ],
      [
        'Benzylic charge can spread into the ring. Aryl halides have stronger bonds from conjugation and resist ordinary nucleophilic substitution.',
        'බෙන්සිලික ආරෝපණය වළල්ලට පැතිරේ. ඇරිල් හේලයිඩවල සංයුග්මනයෙන් බන්ධනය ප්‍රබල වී සාමාන්‍ය නියුක්ලියෝෆිලික ආදේශ අසීරු වේ.',
        'C₆H₅CH₂Br vs C₆H₅Br • C₆H₅CH₂Br + OH⁻ → C₆H₅CH₂OH + Br⁻ • C₆H₅–Br (sp²) • C₆H₅–CH₂–Br (sp³)',
      ],
      [
        'In primary bromoethane, hydroxide attack and bromide loss occur together. In tert-butyl bromide, ionisation can precede attack.',
        'ප්‍රාථමික බ්‍රෝමොඑතේන්හි OH⁻ ප්‍රහාරය හා Br⁻ ඉවත්වීම එකවර වේ. තෘතීයික බියුටයිල් බ්‍රෝමයිඩයේ මුලින් අයනීකරණය විය හැක.',
        'SN2 • v = k[RX][OH⁻] • SN1 • v = k[RX] • HO⁻ + C₂H₅Br → [HO⋯CH₂(CH₃)⋯Br]⁻‡ → C₂H₅OH + Br⁻ • (CH₃)₃CBr → (CH₃)₃C⁺ + Br⁻ • (CH₃)₃C⁺ + OH⁻ → (CH₃)₃COH',
      ],
      [
        'Cyanide attacks through carbon to give a nitrile. Compare direct substitution in a primary halide with competing elimination in tertiary halides.',
        'CN⁻ කාබන් අගින් බැඳී නයිට්‍රයිලයක් දෙයි. ප්‍රාථමික හේලයිඩ ආදේශය හා තෘතීයික හේලයිඩවල තරගකාරී ඉවත් කිරීම සසඳන්න.',
        'CH₃CH₂Br + CN⁻ → CH₃CH₂CN + Br⁻ • CH₃Br + CN⁻ → CH₃CN + Br⁻ • C₆H₅CH₂Br + CN⁻ → C₆H₅CH₂CN + Br⁻ • Cₙ → Cₙ₊₁',
      ],
      [
        'In nitrile hydrolysis the nitrile carbon becomes carboxyl carbon. Reduction makes the same carbon a CH₂ group beside nitrogen.',
        'නයිට්‍රයිල ජල විච්ඡේදනයේ එහි C කාබොක්සිල් C වේ. ඔක්සිහරණයේදී එය N අසල CH₂ වේ.',
        'C₆H₅CN + 2H₂O + H⁺ → C₆H₅COOH + NH₄⁺ • C₆H₅CN + 4[H] → C₆H₅CH₂NH₂ • C₂H₅CN + OH⁻ + H₂O → C₂H₅COO⁻ + NH₃ • C₂H₅COO⁻ + H⁺ → C₂H₅COOH',
      ],
      [
        'Ammonia uses its lone pair to displace bromide. Deprotonation of the alkylammonium ion gives the free amine.',
        'ඇමෝනියා එකසර යුගලයෙන් Br⁻ විස්ථාපනය කරයි. ඇල්කිල්ඇමෝනියම් අයනයෙන් ප්‍රෝටෝනයක් ඉවත් වූ විට නිදහස් ඇමීනය ලැබේ.',
        'CH₃CH₂Br → CH₃CH₂NH₃⁺ → CH₃CH₂NH₂ • C₂H₅Br + NH₃ → C₂H₅NH₃⁺ + Br⁻ • C₂H₅NH₃⁺ + NH₃ ⇌ C₂H₅NH₂ + NH₄⁺ • C₂H₅Br + 2NH₃ → C₂H₅NH₂ + NH₄Br',
      ],
      [
        'An amine remains nucleophilic and can react again. Quaternary ammonium nitrogen has four carbon bonds and no lone pair. An excess of ammonia raises the chance that ammonia rather than an amine attacks the haloalkane, favouring the primary amine.',
        'ඇමීනය නියුක්ලියෝෆිලික නිසා නැවත ප්‍රතික්‍රියා කරයි. චතුර්ථක ඇමෝනියම් N ට C බන්ධන හතරකි. එකසර යුගලයක් නැත. ඇමෝනියා අතිරික්තයක් යෙදූ විට හැලෝඇල්කේනයට ඇමයිනයකට වඩා ඇමෝනියා පහර දීමට ඉඩ වැඩි බැවින් ප්‍රාථමික ඇමයිනය වඩා ලැබේ.',
        'C₂H₅NH₂ → (C₂H₅)₂NH → (C₂H₅)₃N → (C₂H₅)₄N⁺ • (C₂H₅)₃N + C₂H₅Br → (C₂H₅)₄N⁺Br⁻',
      ],
      [
        'Ethoxide can displace halide to make an ether or remove a neighbouring hydrogen to make an alkene.',
        'එතොක්සයිඩය හේලයිඩය විස්ථාපනය කර ඊතරයක් හෝ යාබද H ඉවත් කර ඇල්කීනයක් සාදයි.',
        'C₂H₅Br + C₂H₅O⁻ → C₂H₅OC₂H₅ + Br⁻ • C₂H₅Br + KOH → CH₂=CH₂ + KBr + H₂O • C₂H₅Br + C₂H₅O⁻ → CH₂=CH₂ + C₂H₅OH + Br⁻',
      ],
      [
        'Use bromoethane as a conversion hub. Identify the reagent by whether the carbon count stays the same or rises.',
        'බ්‍රෝමොඑතේන් පරිවර්තනවල C ගණන පවතීද වැඩිවේද අනුව ප්‍රතිකාරකය හඳුනාගන්න.',
        'C₂H₅Br + OH⁻ → C₂H₅OH + Br⁻ • C₂H₅Br + 2NH₃ → C₂H₅NH₂ + NH₄Br • C₂H₅Br + CN⁻ → C₂H₅CN + Br⁻ • C₂H₅Br + Mg → C₂H₅MgBr',
      ],
      [
        'Formation of a Grignard reagent reverses carbon polarity. Its nucleophilic carbon attacks electrophilic carbonyl carbon.',
        'ග්‍රීඤ්ඤා ප්‍රතිකාරකය සෑදීමේදී C ධ්‍රැවීයතාව පෙරළේ. එහි නියුක්ලියෝෆිලික C කාබොනයිල් කාබන් වෙත පහර දෙයි.',
        'Rδ⁺–Xδ⁻ → Rδ⁻–Mgδ⁺X • HCHO + RMgX → RCH₂OMgX • C₂H₅Br + Mg → C₂H₅MgBr • C₂H₅MgBr + H₂O → C₂H₆ + Mg(OH)Br • RCH₂OMgX + H₂O → RCH₂OH + Mg(OH)X',
      ],
      [
        'After hydrolysis ethanal with ethylmagnesium bromide gives butan-2-ol. Propanone instead yields a tertiary alcohol.',
        'එතනැල් හා එතිල්මැග්නීසියම් බ්‍රෝමයිඩයෙන් ජල විච්ඡේදනයෙන් පසු බියුටන්-2-ඔල් ලැබේ. ප්‍රොපනෝන් යෙදූ විට තෘතීයික ඇල්කොහොලයක් ලැබේ.',
        'CH₃CH(OH)CH₂CH₃ • (CH₃)₂C(OH)CH₂CH₃ • CH₃CHO + C₂H₅MgBr → CH₃CH(OMgBr)C₂H₅ • CH₃COCH₃ + C₂H₅MgBr → (CH₃)₂C(OMgBr)C₂H₅ • 2 + 2 = 4 C • 3 + 2 = 5 C',
      ],
      [
        'Esters first give a ketone intermediate that reacts again. Carbon dioxide instead gives a carboxylate before acidification.',
        'එස්ටරයෙන් ලැබෙන කීටෝන අතරමැදිය නැවත ප්‍රතික්‍රියා කරයි. CO₂ යෙදූ විට ආම්ලික කිරීමට පෙර කාබොක්සිලේටයක් ලැබේ.',
        'RCOOR′ → RCOR″ → RC(OH)(R″)₂ • RMgX + CO₂ → RCOOMgX • CH₃COOCH₃ → CH₃COCH₃ → (CH₃)₃COMgBr → (CH₃)₃COH • C₂H₅MgBr + CO₂ → C₂H₅COOMgBr • C₂H₅COOMgBr + HCl → C₂H₅COOH + MgBrCl',
      ],
      [
        'Ethanol, propan-2-ol and 2-methylpropan-2-ol illustrate the three classes. Only the first two carry hydrogen on the OH-bearing carbon.',
        'එතනෝල්, ප්‍රොපන්-2-ඔල් හා 2-මෙතිල්ප්‍රොපන්-2-ඔල් වර්ග තුන දක්වයි. OH දරන C මත H ඇත්තේ පළමු දෙකේය.',
        'CH₃CH₂OH • (CH₃)₂CHOH • (CH₃)₃COH • RCH₂OH (1°, 2H) • R₂CHOH (2°, 1H) • R₃COH (3°, 0H)',
      ],
      [
        'Compare reduction of aldehydes, ketones and acids. Primary aliphatic amines can also give alcohols via unstable diazonium intermediates.',
        'ඇල්ඩිහයිඩ, කීටෝන හා අම්ල ඔක්සිහරණ සසඳන්න. ප්‍රාථමික ඇලිෆැටික ඇමීන අස්ථායී ඩයසෝනියම් අතරමැදි හරහා ඇල්කොහොල දිය හැක.',
        'RCOOH + 4[H] → RCH₂OH + H₂O • RNH₂ + HNO₂ → ROH + N₂ + H₂O • CH₃CHO + 2[H] → CH₃CH₂OH • CH₃COCH₃ + 2[H] → (CH₃)₂CHOH • CH₃COOH + 4[H] → CH₃CH₂OH + H₂O',
      ],
      [
        'Alkyl donation destabilises alkoxide relative to water’s conjugate base. Alcohols release hydrogen with sodium but no CO₂ with carbonate.',
        'ඇල්කිල්වල ඉලෙක්ට්‍රෝන දීම නිසා ඇල්කොක්සයිඩය සාපේක්ෂව අස්ථායීය. ඇල්කොහොල Na සමඟ H₂ දෙන නමුත් කාබනේට සමඟ CO₂ නොදෙයි.',
        '2C₂H₅OH + 2Na → 2C₂H₅ONa + H₂ • ROH ⇌ RO⁻ + H⁺ • C₂H₅ONa + H₂O ⇌ C₂H₅OH + NaOH • 0.10 mol C₂H₅OH ⇒ 0.050 mol H₂',
      ],
      [
        'Alcohol oxygen attacks acyl carbon to form an ester. Phenol also reacts with acyl chlorides. Contrast this with breaking C–O in substitution.',
        'ඇල්කොහොල O ඇසිල් C වෙත පහර දී එස්ටරයක් සාදයි. ෆීනෝලද ඇසිල් ක්ලෝරයිඩ සමඟ ප්‍රතික්‍රියා කරයි. ආදේශයේදී C–O බිඳේ.',
        'C₆H₅OH + CH₃COCl → CH₃COOC₆H₅ + HCl • CH₃COCl + C₂H₅OH → CH₃COOC₂H₅ + HCl • CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O',
      ],
      [
        'Phosphorus halides or HX convert alcohols to alkyl halides. With Lucas reagent, immediate cloudiness suggests a tertiary alcohol.',
        'පොස්පරස් හේලයිඩ හෝ HX මගින් ඇල්කොහොල ඇල්කිල් හේලයිඩ කරයි. ලූකස් ප්‍රතිකාරකය සමඟ වහාම කැලඹීම තෘතීයික ඇල්කොහොලයක් දක්වයි.',
        '3ROH + PCl₃ → 3RCl + H₃PO₃ • ZnCl₂ / HCl • 3ROH + PBr₃ → 3RBr + H₃PO₃ • ROH + HCl → RCl + H₂O • (CH₃)₃COH + HCl → (CH₃)₃CCl + H₂O',
      ],
      [
        'Dehydration forms an alkene. Under ordinary oxidation primary alcohols give aldehydes then acids, secondary ones ketones and tertiary ones resist oxidation.',
        'විජලනයෙන් ඇල්කීන ලැබේ. සාමාන්‍ය ඔක්සිකරණයෙන් ප්‍රාථමික ඇල්කොහොල ඇල්ඩිහයිඩ වී පසුව අම්ලද ද්විතීයික ඒවා කීටෝනද දෙයි. තෘතීයික ඒවා ප්‍රතිරෝධීය.',
        'C₂H₅OH → CH₂=CH₂ + H₂O • CH₃CH₂OH → CH₃CHO → CH₃COOH • (CH₃)₂CHOH + [O] → CH₃COCH₃ + H₂O • CH₃CH₂OH + [O] → CH₃CHO + H₂O • CH₃CHO + [O] → CH₃COOH • CH₃CH(OH)CH₃ → CH₂=CHCH₃ + H₂O',
      ],
    ],
  },
  {
    title: ['Reaction kinetics', 'ප්‍රතික්‍රියා චාලක විද්‍යාව'],
    unit: 11,
    pages: [
      [
        'Collision theory requires enough energy and the correct orientation. In the NO and chlorine example the reacting atoms must meet at the right ends.',
        'ගැටුම් වාදය අනුව නිසි දිශානතිය හා ප්‍රමාණවත් ශක්තිය අවශ්‍යය. NO හා ක්ලෝරීන් ගැටුමේ සුදුසු අග එකිනෙකට හමුවිය යුතුය.',
        'NO + Cl₂ → NOCl + Cl• • Cl• + NO → NOCl • 2NO + Cl₂ → 2NOCl',
      ],
      [
        'The area beyond activation energy on a molecular energy distribution represents particles energetic enough to react. The x-axis gives kinetic energy. Divide the area to the right of Eₐ by the total area to find the energetic fraction.',
        'අණුක ශක්ති ව්‍යාප්ති වක්‍රයේ සක්‍රියන ශක්තියෙන් ඔබ්බට යට වර්ගඵලය ප්‍රතික්‍රියාවට ප්‍රමාණවත් ශක්ති ඇති අංශු දක්වයි. තිරස් අක්ෂය චාලක ශක්තියයි. Eₐ ට දකුණින් ඇති වර්ගඵලය මුළු වර්ගඵලයෙන් බෙදූ විට ප්‍රමාණවත් ශක්තිය ඇති අණු භාගය ලැබේ.',
        'E ≥ Eₐ • E < Eₐ ⇒ insufficient energy ප්‍රමාණවත් ශක්තියක් නැත • E ≥ Eₐ ⇒ possible reaction ප්‍රතික්‍රියාවක් සිදුවිය හැක',
      ],
      [
        'At higher temperature the distribution broadens and its peak falls. The total area stays fixed but the fraction exceeding Eₐ rises.',
        'උෂ්ණත්වය වැඩි විට වක්‍රය පළල් වී මුදුන පහළ යයි. මුළු වර්ගඵලය නොවෙනස්ව Eₐ ඉක්මවන භාගය වැඩිවේ.',
        'T₂ > T₁ • mean energy ∝ T • ⟨E⟩ = 3kBT/2 • Eₘ = 3RT/2 • k = Ae^(−Eₐ/RT)',
      ],
      [
        'A catalyst gives an alternative path with lower activation energy. At constant temperature the distribution stays the same while the threshold moves left.',
        'උත්ප්‍රේරකය අඩු සක්‍රියන ශක්තියක් ඇති විකල්ප මාර්ගයක් දෙයි. එකම උෂ්ණත්වයේ ව්‍යාප්තිය නොවෙනස්ව සීමාව වමට යයි.',
        'Eₐ(cat) < Eₐ • k(cat)/k = e^((Eₐ − Eₐ(cat))/RT)  (A constant නියත විට)',
      ],
      [
        'Increasing concentration or gas pressure increases collision frequency. The transition state has partly formed and partly broken bonds.',
        'සාන්ද්‍රණය හෝ වායු පීඩනය වැඩි කිරීමෙන් ගැටුම් සංඛ්‍යාතය වැඩිවේ. සංක්‍රාන්ති අවස්ථාවේ අර්ධව සෑදුණු හා බිඳුණු බන්ධන ඇත.',
        'NO + Cl₂ → [ON⋯Cl⋯Cl]‡ → NOCl + Cl• • [A] = n/V • P = [A]RT • V → V/2 ⇒ [A] → 2[A]',
      ],
      [
        'On an endothermic energy profile products lie higher than reactants. Measure the forward activation energy from reactants to the peak.',
        'තාප අවශෝෂක ශක්ති සටහනේ ඵල ප්‍රතික්‍රියකවලට ඉහළය. ඉදිරි සක්‍රියන ශක්තිය ප්‍රතික්‍රියක මට්ටමේ සිට මුදුනට මනියි.',
        'ΔH > 0 • Eₐ(f) > Eₐ(r) • Eₐ(f) = E‡ − E(R) • Eₐ(r) = E‡ − E(P) • ΔH = E(P) − E(R) = Eₐ(f) − Eₐ(r)',
      ],
      [
        'In an exothermic reaction products lie lower. Each peak is a transition state and a minimum between peaks represents an intermediate.',
        'තාපදායක ප්‍රතික්‍රියාවේ ඵල පහළය. එක් එක් මුදුන සංක්‍රාන්ති අවස්ථාවකි. මුදුන් අතර පහළ ලක්ෂ්‍යය අතරමැදියකි.',
        'ΔH = Eₐ(f) − Eₐ(r) < 0 • Eₐ(f) < Eₐ(r) • Eₐ(f) = 60, Eₐ(r) = 100 kJ mol⁻¹ ⇒ ΔH = 60 − 100 = −40 kJ mol⁻¹',
      ],
      [
        'For a two-step mechanism measure each barrier from the preceding minimum. The slower step can control the overall rate.',
        'පියවර දෙකක යාන්ත්‍රණයක එක් එක් ශක්ති බාධකය ඊට පෙර අවමයේ සිට මනියි. මන්දගාමී පියවර සමස්ත ශීඝ්‍රතාව පාලනය කළ හැක.',
        'A → I → P • Eₐ₁ = E‡₁ − E(A) • Eₐ₂ = E‡₂ − E(I) • ΔH = ΔH₁ + ΔH₂',
      ],
      [
        'Compare equal masses of powdered and lump calcium carbonate at fixed acid concentration. Greater exposed surface speeds gas evolution. With acid in excess both curves end at the same gas volume. The powder gives a steeper initial tangent and reaches the plateau sooner.',
        'එකම අම්ල සාන්ද්‍රණයේ සමාන ස්කන්ධවල CaCO₃ කුඩු හා කැබලි සසඳන්න. වැඩි නිරාවරණ පෘෂ්ඨයෙන් වායුව වේගයෙන් පිටවේ. අම්ලය අතිරික්ත නම් වක්‍ර දෙකම එකම අවසාන වායු පරිමාවට ළඟා වේ. කුඩුවල මුල් ස්පර්ශකයේ අනුක්‍රමණය වැඩි නිසා වක්‍රය කලින් තිරස් වේ.',
        'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂ • n(CO₂) = n(CaCO₃) • v(CO₂) = ΔV(CO₂)/Δt',
      ],
      [
        'A catalyst is regenerated and changes neither enthalpy nor equilibrium position. Manganese dioxide speeds hydrogen peroxide decomposition.',
        'නැවත ලැබෙන උත්ප්‍රේරකය එන්තැල්පිය හෝ සමතුලිත පිහිටීම වෙනස් නොකරයි. MnO₂ හයිඩ්‍රජන් පෙරොක්සයිඩ වියෝජනය වේගවත් කරයි.',
        '2H₂O₂ → 2H₂O + O₂ • −½Δ[H₂O₂]/Δt = Δ[O₂]/Δt • 2 mol H₂O₂ ⇒ 1 mol O₂',
      ],
      [
        'Homogeneous catalysts share the reactant phase. Heterogeneous catalysts work at an interface where molecules adsorb, react and desorb.',
        'සමජාතීය උත්ප්‍රේරකය ප්‍රතික්‍රියක කලාපයේමය. විෂමජාතීය උත්ප්‍රේරණයේ අතුරුමුහුණතක අධිශෝෂණය, ප්‍රතික්‍රියාව හා විශෝෂණය සිදුවේ.',
        'Fe²⁺/Fe³⁺ (aq) • Fe(s) / N₂, H₂ • Ni(s) / C₂H₄, H₂ • S₂O₈²⁻ + 2Fe²⁺ → 2SO₄²⁻ + 2Fe³⁺ • 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ • C₂H₄ + H₂ → C₂H₆ (Ni)',
      ],
      [
        'Use a chord for average rate and a tangent for instantaneous rate. Negate the reactant slope to report a positive disappearance rate.',
        'මධ්‍යන්‍ය ශීඝ්‍රතාවට ජ්‍යායේද ක්ෂණික ශීඝ්‍රතාවට ස්පර්ශකයේද අනුක්‍රමණය ගන්න. ප්‍රතික්‍රියක අඩුවීම ධනව දැක්වීමට ඍණ ලකුණ යොදන්න.',
        'v = −Δ[A]/Δt • mol dm⁻³ s⁻¹ • v(avg) = (c₁ − c₂)/(t₂ − t₁) • v(t) = −d[A]/dt • aA → bB • v = −(1/a)d[A]/dt = (1/b)d[B]/dt',
      ],
      [
        'Acidified thiosulfate forms suspended sulfur. Vary thiosulfate volume while holding total volume and acid concentration fixed.',
        'ආම්ලික තයෝසල්ෆේටයෙන් සල්ෆර් අංශු සෑදේ. මුළු පරිමාව හා අම්ල සාන්ද්‍රණය නියතව තයෝසල්ෆේට පරිමාව වෙනස් කරයි.',
        'S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O • 25, 20, 15, 10, 5 cm³ • Na₂S₂O₃ + 2HCl → 2NaCl + S + SO₂ + H₂O • V(Na₂S₂O₃) / V(H₂O) / V(HCl) (cm³) • 25 / 0 / 5 • 20 / 5 / 5 • 15 / 10 / 5 • 10 / 15 / 5 • 5 / 20 / 5 • V(total) = 30 cm³',
      ],
      [
        'Time the disappearance of a cross under the vessel. With fixed depth and visibility threshold reciprocal time approximates relative initial rate.',
        'බඳුන යට කතිරය නොපෙනීමට ගතවන කාලය මනියි. ගැඹුර හා දෘශ්‍ය සීමාව නියත විට කාලයේ පරස්පරය සාපේක්ෂ ආරම්භක ශීඝ්‍රතාව දක්වයි.',
        'v ∝ 1/t • 1/t = k′[S₂O₃²⁻]ⁿ • [S₂O₃²⁻]₀ = c(stock) × V/30 • [S₂O₃²⁻]₀/c(stock) = 5/6, 2/3, 1/2, 1/3, 1/6 • v = k[S₂O₃²⁻]ⁿ[H⁺]ᵐ',
      ],
      [
        'With constant final volume concentration is proportional to stock volume. The slope of a log–log rate plot gives the order. If doubling the volume halves the time, the order is log 2 divided by log 2, or one.',
        'අවසාන පරිමාව නියත විට සාන්ද්‍රණය මුල් ද්‍රාවණ පරිමාවට සමානුපාතිකය. ලඝු ප්‍රස්තාරයේ අනුක්‍රමණය ප්‍රතික්‍රියා පෙළ දෙයි. පරිමාව දෙගුණ කළ විට කාලය අඩක් වේ නම් පෙළ log 2 බෙදීම log 2 හෙවත් එකකි.',
        'log(1/t) = n log V + log k′ • x = log V • y = log(1/t) = −log t • n = (y₂ − y₁)/(x₂ − x₁) • log k′ = y − nx',
      ],
      [
        'For magnesium and acid compare equal clean ribbon lengths and vary acid concentration. Measure the time for the same reaction extent.',
        'Mg හා අම්ලය සඳහා සමාන පිරිසිදු පටි දිග ගෙන අම්ල සාන්ද්‍රණය වෙනස් කරයි. එකම ප්‍රතික්‍රියා ප්‍රමාණයට ගතවන කාලය සසඳයි.',
        'Mg + 2H⁺ → Mg²⁺ + H₂ • 1/t ∝ [H⁺]ⁿ • Mg + 2HCl → MgCl₂ + H₂ • V(HCl) / V(H₂O) (cm³) • 25 / 0 • 20 / 5 • 15 / 10 • 10 / 15 • 5 / 20 • [H⁺]₀ = c(HCl) × V(HCl)/25',
      ],
      [
        'On a rate against concentration graph, zero order is horizontal, first order a straight line through zero and second order a parabola.',
        'ශීඝ්‍රතාව හා සාන්ද්‍රණය අතර ප්‍රස්තාරය ශූන්‍ය පෙළට තිරස්ය. පළමු පෙළට මූලය හරහා සරල රේඛාවකි. දෙවන පෙළට පරාවලයකි.',
        'v = k • v = k[A] • v = k[A]² • [A] × 2 ⇒ v × 1 (n = 0), v × 2 (n = 1), v × 4 (n = 2) • k₀ mol dm⁻³ s⁻¹ • k₁ s⁻¹ • k₂ dm³ mol⁻¹ s⁻¹',
      ],
      [
        'Iron(III) oxidises iodide. A fixed amount of thiosulfate consumes the first iodine produced before starch gives a blue colour.',
        'Fe³⁺ අයඩයිඩ ඔක්සිකරණය කරයි. පිෂ්ටය නිල් වීමට පෙර නියත තයෝසල්ෆේට ප්‍රමාණයක් මුලින් සෑදෙන අයඩින් වැය කරයි.',
        '2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ • I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻ • 2Fe³⁺ + 2S₂O₃²⁻ → 2Fe²⁺ + S₄O₆²⁻ • n(I₂) = ½n(S₂O₃²⁻) • V(Fe³⁺) / V(H₂O) / V(I⁻) / V(S₂O₃²⁻) (cm³) • 25 / 0 / 5 / 2 • 20 / 5 / 5 / 2 • 15 / 10 / 5 / 2 • 10 / 15 / 5 / 2 • 5 / 20 / 5 / 2',
      ],
      [
        'Keep iodide and the clock endpoint fixed. Compare two reciprocal times to determine order with respect to iron(III). Plot reciprocal time against the volume of iron(III) solution. Check whether the curve is horizontal, linear through the origin or quadratic. The log plot gives the order directly.',
        'අයඩයිඩ හා වර්ණ වෙනස්වීමේ සීමාව නියතව තබන්න. කාල පරස්පර දෙක සසඳා Fe³⁺ සම්බන්ධ පෙළ සොයන්න. යකඩ(III) ද්‍රාවණයේ පරිමාවට එරෙහිව කාලයේ පරස්පරය ප්‍රස්තාරගත කරන්න. වක්‍රය තිරස් ද මූලයෙන් යන සරල රේඛාවක් ද වර්ගජ ද බලන්න. ලඝු ප්‍රස්තාරයෙන් පෙළ කෙළින්ම ලැබේ.',
        '1/t = k′[Fe³⁺]ᵐ • m = log(t₁/t₂) / log([Fe³⁺]₂/[Fe³⁺]₁) • v = k[Fe³⁺]ᵐ[I⁻]ⁿ • 1/t = k″V(Fe³⁺)ᵐ • log(1/t) = m log V(Fe³⁺) + log k″',
      ],
    ],
  },
  {
    title: ['Chemical equilibrium', 'රසායනික සමතුලිතතාව'],
    unit: 12,
    pages: [
      [
        'A reversible reaction proceeds in both directions. A closed system prevents matter escaping so products can react to regenerate reactants. Starting with A and B alone, the reverse rate is zero at first. It rises only after C and D appear.',
        'ප්‍රතිවර්ත්‍ය ප්‍රතික්‍රියාව දෙදිශාවටම සිදුවේ. සංවෘත පද්ධතියෙන් ද්‍රව්‍ය පිට නොවන නිසා ඵලවලින් ප්‍රතික්‍රියක නැවත සෑදිය හැක. ආරම්භයේ A හා B පමණක් ඇත්නම් පසු ප්‍රතික්‍රියා ශීඝ්‍රතාව ශූන්‍යය. එය වැඩි වන්නේ C හා D සෑදුණු පසුවය.',
        'A + B ⇌ C + D • A + B → C + D • C + D → A + B',
      ],
      [
        'As products accumulate the reverse rate rises. At dynamic equilibrium both rates are equal and nonzero. Concentrations stay constant but can differ. On a rate–time graph the two curves meet. On a concentration–time graph they become horizontal at their own equilibrium values.',
        'ඵල වැඩිවීමෙන් පසු ශීඝ්‍රතාව වැඩිවේ. ගතික සමතුලිතතාවේ දෙදිශාවේ ශීඝ්‍රතා සමාන හා ශූන්‍ය නොවේ. සාන්ද්‍රණ නියත නමුත් අසමාන විය හැක. ශීඝ්‍රතාව හා කාලය අතර ප්‍රස්තාරයේ වක්‍ර දෙක හමුවේ. සාන්ද්‍රණ හා කාල ප්‍රස්තාරයේ වක්‍ර තම තමන්ගේ සමතුලිත අගවලදී තිරස් වේ.',
        'v(forward) = v(reverse) • v(net) = v(f) − v(r) = 0 • Δ[A]/Δt = Δ[B]/Δt = Δ[C]/Δt = Δ[D]/Δt = 0',
      ],
      [
        'In a sealed vessel evaporation and condensation eventually balance. At melting equilibrium freezing and melting rates are equal. When vapour escapes continuously from an open vessel, a steady vapour pressure cannot be established in the same way.',
        'වසා ඇති බඳුනක වාෂ්පීකරණය හා ඝනීභවනය සම වේ. ද්‍රවාංකයේදී දියවීම හා මිදීම සම වේ. විවෘත බඳුනකින් වාෂ්ප දිගටම පිටවන විට මේ ආකාරයෙන් ස්ථිර වාෂ්ප පීඩනයක් පිහිටුවිය නොහැක.',
        'H₂O(l) ⇌ H₂O(g) • H₂O(s) ⇌ H₂O(l) • v(evaporation) = v(condensation) • v(melting) = v(freezing)',
      ],
      [
        'Distinguish phase changes from reversible chemical transformations. Dissociation of weak acids and dissolution of sparingly soluble salts give ionic equilibria. The pure solid has constant activity so it does not appear in the solubility product.',
        'කලාප වෙනස්වීම් හා ප්‍රතිවර්ත්‍ය රසායනික වෙනස්වීම් වෙන්කරන්න. දුබල අම්ල විඝටනය හා අල්ප ද්‍රාව්‍ය ලවණ දියවීම අයනික සමතුලිතතා වේ. පිරිසිදු ඝනයේ සක්‍රියතාව නියත බැවින් එය ද්‍රාව්‍යතා ගුණිත ප්‍රකාශයට ඇතුළත් නොවේ.',
        'CH₃COOH ⇌ CH₃COO⁻ + H⁺ • AgCl(s) ⇌ Ag⁺ + Cl⁻ • Ka = [CH₃COO⁻][H⁺]/[CH₃COOH] • Ksp = [Ag⁺][Cl⁻]',
      ],
      [
        'At fixed temperature equilibrium can be approached from either side. A disturbance changes the rates until a new balance is reached.',
        'නියත උෂ්ණත්වයේ දෙපසින්ම සමතුලිතතාවට ළඟාවිය හැක. බාධාවකින් ශීඝ්‍රතා වෙනස් වී නැවත සමතුලිත වේ.',
        'Kc = [C][D]/([A][B]) • aA + bB ⇌ cC + dD • Kc = [C]ᶜ[D]ᵈ/([A]ᵃ[B]ᵇ) • K(reverse) = 1/K(forward)',
      ],
      [
        'Le Chatelier’s principle predicts a shift opposing the imposed change. Track concentration, temperature and gas pressure separately. Use the instantaneous concentrations for Q and equilibrium concentrations for K. For the next graphs let a, b, c and d denote the initial equilibrium concentrations and x the concentration reacting after the change.',
        'ලෙ චැටලියේ මූලධර්මය අනුව පනවන වෙනස අවම කරන දිශාවට සමතුලිතතාව මාරු වේ. සාන්ද්‍රණය, උෂ්ණත්වය හා වායු පීඩනය වෙන්ව සලකන්න. Q සඳහා එම මොහොතේ සාන්ද්‍රණ ද K සඳහා සමතුලිත සාන්ද්‍රණ ද ගන්න. ඊළඟ ප්‍රස්තාරවල මුල් සමතුලිත සාන්ද්‍රණ a, b, c, d ලෙසත් වෙනසෙන් පසු ප්‍රතික්‍රියා වන සාන්ද්‍රණය x ලෙසත් ගනිමු.',
        'Q < K → • Q > K ← • Q = [C][D]/([A][B]) • Q = K ⇒ v(f) = v(r)',
      ],
      [
        'Add reactant A at constant volume. Only its concentration jumps at first. Forward reaction then consumes some A and B while increasing products.',
        'නියත පරිමාවේ A එක් කළ විට මුලින් එහි සාන්ද්‍රණය පමණක් වහා ඉහළ යයි. පසුව A හා B වැයවී ඵල වැඩිවේ.',
        '[A] ↑ • [B] ↓ • [C], [D] ↑ • [A] a → a + h → a + h − x • [B] b → b − x • [C] c → c + x • [D] d → d + x • Q = K × a/(a + h) < K',
      ],
      [
        'On the rate graph adding reactant raises the forward rate immediately. Reverse rate increases as products build up until the curves meet. Doubling A halves Q before any reaction occurs. Only the forward rate has an instantaneous upward step for the elementary reaction.',
        'ප්‍රතික්‍රියකයක් එක් කළ විට ඉදිරි ශීඝ්‍රතාව වහා වැඩිවේ. ඵල වැඩිවීමෙන් පසු ශීඝ්‍රතාවද වැඩිවී වක්‍ර හමුවේ. ප්‍රතික්‍රියාව සිදුවීමට පෙර A දෙගුණ කළ විට Q අඩක් වේ. මූලික ප්‍රතික්‍රියාවේ එක්වර ඉහළ පනින්නේ ඉදිරි ශීඝ්‍රතාව පමණි.',
        'v(f) > v(r) → v(f) = v(r) • [A] × 2 ⇒ Q = K/2 • A + B → C + D',
      ],
      [
        'Adding product at fixed volume raises the reverse rate first. The net reverse reaction replaces some reactants without changing K.',
        'නියත පරිමාවේ ඵලයක් එක් කළ විට මුලින් පසු ශීඝ්‍රතාව වැඩිවේ. K වෙනස් නොවී පසු ප්‍රතික්‍රියාවෙන් ප්‍රතික්‍රියක වැඩිවේ.',
        'Q > K • [C] c → c + h → c + h − x • [D] d → d − x • [A] a → a + x • [B] b → b + x • Q = K × (c + h)/c',
      ],
      [
        'Removing A gives a downward step in its concentration and forward rate. The reverse reaction partly replenishes A and consumes products.',
        'A ඉවත් කළ විට එහි සාන්ද්‍රණය හා ඉදිරි ශීඝ්‍රතාව එක්වර අඩුවේ. පසු ප්‍රතික්‍රියාවෙන් ඵල වැයවී A කොටසක් නැවත ලැබේ.',
        'Q > K • C + D → A + B • [A] a → a − h → a − h + x • [B] b → b + x • [C] c → c − x • [D] d → d − x • [A] ÷ 2 ⇒ Q = 2K',
      ],
      [
        'Remove product C. Its concentration drops instantly. Subsequent forward reaction replaces some C, increases D and lowers A and B.',
        'C ඵලය ඉවත් කළ විට එහි සාන්ද්‍රණය වහා අඩුවේ. ඉදිරි ප්‍රතික්‍රියාවෙන් C කොටසක් නැවත ලැබී D වැඩිවී A හා B අඩුවේ.',
        'Q < K • [C] c → c − h → c − h + x • [D] d → d + x • [A] a → a − x • [B] b → b − x • Q = K × (c − h)/c',
      ],
      [
        'Product withdrawal lowers the reverse rate immediately. Both rates then approach a common value. At fixed temperature the original equilibrium constant still applies. The product curve has a vertical drop followed by a gradual recovery. A smooth change in the other curves distinguishes reaction from direct removal.',
        'ඵල ඉවත් කළ විට පසු ශීඝ්‍රතාව වහා අඩුවේ. පසුව ශීඝ්‍රතා දෙක සමාන අගයකට ළඟාවේ. උෂ්ණත්වය නියත නම් මුල් සමතුලිතතා නියතයම යෙදේ. ඵල වක්‍රයේ සිරස් පහළ බැසීමකට පසු ක්‍රමයෙන් ඉහළ යාමක් ඇත. අනෙක් වක්‍රවල ක්‍රමික වෙනස ඍජු ඉවත් කිරීමෙන් ප්‍රතික්‍රියාව වෙන් කර පෙන්වයි.',
        'K₁ = K₂ • [C] ÷ 2 ⇒ Q = K/2 • v(f) > v(r) → v(f) = v(r)',
      ],
      [
        'Heating an endothermic equilibrium favours products. Both rates jump but the higher activation barrier makes the forward rate more temperature-sensitive. At fixed volume the concentrations cannot jump on heating. The rate constants change immediately.',
        'තාප අවශෝෂක සමතුලිතතාවක් රත් කළ විට ඵල වැඩිවේ. දෙදිශාවේ ශීඝ්‍රතා වැඩි වුවත් ඉහළ බාධකය ඇති ඉදිරි ප්‍රතික්‍රියාවට වැඩි බලපෑමකි. පරිමාව නියත නම් රත් කළ සැණින් සාන්ද්‍රණ නොවෙනස් වේ. ශීඝ්‍රතා නියත වහා වෙනස් වේ.',
        'ΔH > 0 • T ↑ ⇒ K ↑ • A + B + heat (තාපය) ⇌ C + D • K₂ > K₁ • Q = K₁ < K₂',
      ],
      [
        'Cooling the same endothermic system favours the exothermic reverse reaction. Reactant concentrations rise gradually and product concentrations fall.',
        'එම තාප අවශෝෂක පද්ධතිය සිසිල් කළ විට තාපදායක පසු ප්‍රතික්‍රියාවට වාසි වේ. ක්‍රමයෙන් ප්‍රතික්‍රියක වැඩිවී ඵල අඩුවේ.',
        'ΔH > 0 • T ↓ ⇒ K ↓ • K₂ < K₁ • Q = K₁ > K₂ • [A] ↑, [B] ↑, [C] ↓, [D] ↓',
      ],
      [
        'Cooling slows both directions. The forward rate falls more in this example and stays below the reverse rate until equilibrium returns. For an exothermic forward reaction reverse the predicted shift. Cooling then increases K and favours products.',
        'සිසිල් කිරීමෙන් දෙදිශාවේම ශීඝ්‍රතා අඩුවේ. මෙහි ඉදිරි ශීඝ්‍රතාව වැඩිපුර පහළ ගොස් නැවත සමතුලිත වනතුරු අඩුව පවතී. ඉදිරි ප්‍රතික්‍රියාව තාපදායක නම් විස්ථාපන දිශාව මාරු වේ. එවිට සිසිල් කිරීමෙන් K වැඩි වී ඵල සෑදීම වාසිදායක වේ.',
        'v(f) < v(r) → v(f) = v(r) • k = Ae^(−Eₐ/RT) • Eₐ(f) − Eₐ(r) = ΔH',
      ],
      [
        'Compression at fixed temperature favours fewer gas molecules. In ammonia synthesis all gas concentrations first rise, then nitrogen and hydrogen are consumed.',
        'නියත උෂ්ණත්වයේ සම්පීඩනයෙන් අඩු වායු අණු පැත්තට වාසි වේ. ඇමෝනියා සංස්ලේෂණයේ මුලින් සියලු සාන්ද්‍රණ වැඩිවී පසුව N₂ හා H₂ වැයවේ.',
        'N₂ + 3H₂ ⇌ 2NH₃ • Δn(g) = −2 • Q = [NH₃]²/([N₂][H₂]³) • V → V/2 ⇒ Q = 2²K/2⁴ = K/4 • Δ[N₂] = −x, Δ[H₂] = −3x, Δ[NH₃] = +2x',
      ],
      [
        'Compression raises both reaction rates and the system shifts towards ammonia. Expansion lowers all concentrations at once and favours ammonia dissociation.',
        'සම්පීඩනයෙන් ශීඝ්‍රතා දෙක වැඩිවී ඇමෝනියා සෑදේ. ප්‍රසාරණයෙන් සියලු සාන්ද්‍රණ වහා අඩුවී ඇමෝනියා විඝටනයට වාසි වේ.',
        'V ↑ ⇒ P ↓ ⇒ 2NH₃ → N₂ + 3H₂ • V → 2V ⇒ Q = (½)²K/(½)⁴ = 4K • Δ[N₂] = +x, Δ[H₂] = +3x, Δ[NH₃] = −2x',
      ],
      [
        'Expansion changes partial pressures. When both sides have equal gas coefficients their pressure factors cancel in the quotient and no shift occurs. Adding an inert gas at constant volume and temperature leaves reacting gas partial pressures unchanged.',
        'ප්‍රසාරණයෙන් ආංශික පීඩන වෙනස් වේ. දෙපස වායු සංගුණක එකතු සමාන නම් අනුපාතයේ පීඩන සාධක කැපී මාරුවක් නොවේ. පරිමාව හා උෂ්ණත්වය නියතව නිෂ්ක්‍රිය වායුවක් එකතු කළ විට ප්‍රතික්‍රියාකාරී වායුවල ආංශික පීඩන වෙනස් නොවේ.',
        'H₂(g) + I₂(g) ⇌ 2HI(g) • Δn = 0 • Qp = p(HI)²/(p(H₂)p(I₂)) • V → 2V ⇒ Qp = (½)²Kp/(½)² = Kp',
      ],
      [
        'A catalyst accelerates both directions. Equilibrium is reached sooner with the same final composition and equilibrium constant. If added at equilibrium the catalyst raises both rates to a new common value with no change in the horizontal concentration lines.',
        'උත්ප්‍රේරකය දෙදිශාවම වේගවත් කරයි. අවසාන සංයුතිය හා සමතුලිතතා නියතය නොවෙනස්ව ඉක්මනින් සමතුලිතතාව ලැබේ. සමතුලිත අවස්ථාවේ උත්ප්‍රේරකයක් එකතු කළ විට ශීඝ්‍රතා දෙකම එකම නව අගයකට වැඩි වේ. තිරස් සාන්ද්‍රණ රේඛා වෙනස් නොවේ.',
        'K(cat) = K • v(f) = v(r) • ΔH(cat) = ΔH',
      ],
      [
        'Colourless dinitrogen tetroxide dissociates endothermically to brown nitrogen dioxide. Heating darkens the gas mixture and cooling lightens it.',
        'අවර්ණ ඩයිනයිට්‍රජන් ටෙට්‍රොක්සයිඩය තාපය උරාගෙන දුඹුරු නයිට්‍රජන් ඩයොක්සයිඩයට විඝටනය වේ. රත් කිරීමෙන් වර්ණය තදවේ. සිසිලෙන් අඩුවේ.',
        'N₂O₄(g) ⇌ 2NO₂(g) • ΔH > 0 • Kc = [NO₂]²/[N₂O₄] • Kp = p(NO₂)²/p(N₂O₄) • T ↑ ⇒ K ↑ ⇒ [NO₂] ↑',
      ],
      [
        'Rapid compression initially intensifies the brown colour by increasing NO₂ concentration. Partial fading follows as the equilibrium favours N₂O₄.',
        'වේගවත් සම්පීඩනයේදී NO₂ සාන්ද්‍රණය වැඩිවී දුඹුරු වර්ණය වහා තදවේ. පසුව N₂O₄ සෑදීමෙන් වර්ණය තරමක් අඩුවේ.',
        '2NO₂ ⇌ N₂O₄ • N₂O₄ ⇌ 2NO₂ • V → V/2 ⇒ Q = 2²K/2 = 2K • 2NO₂ → N₂O₄',
      ],
      [
        'Iron(III) and thiocyanate form a red complex. Extra iron(III) or thiocyanate increases red intensity compared with a control.',
        'Fe³⁺ හා තයෝසයනේට රතු සංකීර්ණයක් සාදයි. සම්මත සාම්පලයට සාපේක්ෂව එක් අයනයක් වැඩි කිරීමෙන් රතු වර්ණය තදවේ.',
        'Fe³⁺ + SCN⁻ ⇌ [FeSCN]²⁺ • Kc = [FeSCN²⁺]/([Fe³⁺][SCN⁻]) • [Fe³⁺] × 2 ⇒ Q = K/2 • [SCN⁻] × 2 ⇒ Q = K/2 • Fe³⁺ + SCN⁻ → [FeSCN]²⁺',
      ],
      [
        'Removing free iron(III) with a competing ligand shifts the thiocyanate equilibrium left. Dilution favours the side with more dissolved particles. The immediate fall in colour intensity from dilution is followed by further fading as some red complex dissociates.',
        'වෙනත් ලිගන්ඩයකින් නිදහස් Fe³⁺ ඉවත් කළ විට තයෝසයනේට සමතුලිතතාව වමට යයි. තනුක කිරීම දියවූ අංශු වැඩි පැත්තට වාසි වේ. තනුක කිරීමෙන් වහා පැහැය අඩුවී රතු සංකීර්ණයෙන් කොටසක් විඝටනය වන විට පැහැය තවත් අඩුවේ.',
        '[FeSCN]²⁺ ⇌ Fe³⁺ + SCN⁻ • V → 2V ⇒ Q = (½)K/(½)² = 2K • [FeSCN]²⁺ → Fe³⁺ + SCN⁻',
      ],
    ],
  },
  {
    title: ['Acids and bases', 'අම්ල හා භෂ්ම'],
    unit: 12,
    pages: [
      [
        'An Arrhenius acid increases H⁺ in water and a base increases OH⁻. A Lewis acid accepts an electron pair and a Lewis base donates it. In Brønsted–Lowry theory proton donors and acceptors form conjugate pairs differing by H⁺.',
        'ආර්හීනියස් අම්ල ජලයේ H⁺ ද භෂ්ම OH⁻ ද වැඩි කරයි. ලුවිස් අම්ල ඉලෙක්ට්‍රෝන යුගලයක් පිළිගන්නා අතර භෂ්ම එය දෙයි. බ්‍රොන්ස්ටඩ්–ලෝරි අම්ල ප්‍රෝටෝන දායකය. භෂ්ම ප්‍රෝටෝන ප්‍රතිග්‍රාහකය. සංයුග්ම යුගලයක වෙනස H⁺ එකකි.',
        'BF₃ + :NH₃ → F₃B←NH₃ • CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ • NH₃ + H₂O ⇌ NH₄⁺ + OH⁻',
      ],
      [
        'Water undergoes self-ionisation. Its concentration is nearly constant at 1000/18 ≈ 55.6 mol dm⁻³, absorbed in the ionic product Kw. At 25 °C pure water has equal ion concentrations of 10⁻⁷ mol dm⁻³.',
        'ජලය ස්වයං අයනීකරණයට ලක්වේ. ජලයේ සාන්ද්‍රණය 1000/18 ≈ 55.6 mol dm⁻³ ලෙස නියත බැවින් එය ජලයේ අයනික ගුණිතය වන Kw තුළට ඇතුළත් කරයි. 25 °C දී සංශුද්ධ ජලයේ එක් එක් අයන සාන්ද්‍රණය 10⁻⁷ mol dm⁻³ වේ.',
        '2H₂O ⇌ H₃O⁺ + OH⁻ • Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴ • pH = −log₁₀[H₃O⁺] • pOH = −log₁₀[OH⁻]',
      ],
      [
        'A tenfold increase in hydronium lowers pH by one and raises pOH by one at fixed temperature. Compare the two concentrations to distinguish acidic, neutral and basic solutions. Neutral pH is 7 at 25 °C.',
        'නියත උෂ්ණත්වයේ දී හයිඩ්‍රෝනියම් සාන්ද්‍රණය දස ගුණයක් වූ විට pH එකකින් අඩුවී pOH එකකින් වැඩිවේ. H₃O⁺ වැඩි නම් ආම්ලිකය. OH⁻ වැඩි නම් භාෂ්මිකය. දෙක සමාන නම් උදාසීනය. 25 °C දී උදාසීන pH අගය 7 කි.',
        'pH + pOH = pKw • [H₃O⁺] = 10⁻ᵖᴴ • 25 °C → pKw = 14',
      ],
      [
        'Ionisation of water is endothermic. Heating increases Kw and both ion concentrations equally in pure water. Neutral pH therefore falls as temperature rises. A pH below 7 can represent neutral hot water.',
        'ජලයේ අයනීකරණය තාප අවශෝෂකය. රත් කිරීමෙන් Kw වැඩිවී පිරිසිදු ජලයේ අයන දෙවර්ගයේම සාන්ද්‍රණ සමානව වැඩිවේ. එනිසා උදාසීන pH අගය අඩුවේ. උණු ජලය pH 7 ට අඩු වුවත් උදාසීන විය හැකිය.',
        '[H₃O⁺] = [OH⁻] = √Kw • pH = ½pKw • 0 °C ≈ 7.48 • 25 °C ≈ 7.00 • 50 °C ≈ 6.63',
      ],
      [
        'Strong acids and bases ionise essentially completely. Count the ions per formula unit. Weak acids such as ethanoic acid establish an equilibrium. A larger Ka or smaller pKa indicates a stronger acid.',
        'ප්‍රබල අම්ල හා භෂ්ම සම්පූර්ණයෙන් පාහේ අයනීකරණය වේ. සූත්‍ර ඒකකයකින් ලැබෙන අයන ගණන සලකන්න. එතනොයික් අම්ලය වැනි දුබල අම්ල සමතුලිතතාවක් ඇති කරයි. Ka වැඩි හෝ pKa අඩු විට අම්ලය ප්‍රබල වේ.',
        'Ba(OH)₂ → Ba²⁺ + 2OH⁻ • Ka = [H₃O⁺][CH₃COO⁻]/[CH₃COOH] • pKa = −log₁₀Ka • pH = pKa + log₁₀([A⁻]/[HA])',
      ],
      [
        'Ammonia is a weak base. Multiply its base dissociation expression by the acid dissociation expression for ammonium. Cancelling the conjugate pair leaves the ionic product of water. A stronger base has a weaker conjugate acid.',
        'ඇමෝනියා දුබල භෂ්මයකි. එහි භෂ්ම විඝටන ප්‍රකාශනය ඇමෝනියම් අයනයේ අම්ල විඝටන ප්‍රකාශනයෙන් ගුණ කර සංයුග්ම යුගලය කපා හැරිය විට ජලයේ අයනික ගුණිතය ලැබේ. භෂ්මය ප්‍රබල වන විට එහි සංයුග්ම අම්ලය දුබල වේ.',
        'Kb = [NH₄⁺][OH⁻]/[NH₃] • Ka = [NH₃][H₃O⁺]/[NH₄⁺] • KaKb = Kw • pKa + pKb = pKw',
      ],
      [
        'Classify salts by the strengths of their parent acid and base. Neither Na⁺ nor Cl⁻ hydrolyses appreciably, so a sodium chloride solution stays neutral. The same reasoning applies to potassium nitrate.',
        'ලවණයක් සෑදූ අම්ලයේ හා භෂ්මයේ ප්‍රබලතාව අනුව ජල විච්ඡේදනය විමසන්න. Na⁺ හා Cl⁻ සැලකිය යුතු ලෙස ජල විච්ඡේදනය නොවන නිසා සෝඩියම් ක්ලෝරයිඩ් ද්‍රාවණය උදාසීනය. පොටෑසියම් නයිට්‍රේට් සඳහා ද එසේය.',
        'NaCl → Na⁺ + Cl⁻ • HCl + NaOH → NaCl + H₂O • [H₃O⁺] = [OH⁻]',
      ],
      [
        'Ammonium chloride is a salt of a weak base and a strong acid. Chloride is a spectator. Ammonium donates a proton to water, so hydronium exceeds hydroxide. Find Ka from the Kb of ammonia.',
        'ඇමෝනියම් ක්ලෝරයිඩ් දුබල භෂ්මයක හා ප්‍රබල අම්ලයක ලවණයකි. ක්ලෝරයිඩ් අයනය සහභාගී නොවේ. ඇමෝනියම් ජලයට ප්‍රෝටෝනයක් දෙන නිසා හයිඩ්‍රෝනියම් වැඩිය. ඇමෝනියාහි Kb යොදා Ka සොයන්න.',
        'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ • Ka = 10⁻¹⁴/(1.8 × 10⁻⁵) ≈ 5.6 × 10⁻¹⁰',
      ],
      [
        'In 0.05 mol dm⁻³ ammonium chloride, set x equal to the hydronium formed. As x is small, replace 0.05 − x by 0.05 and check the percentage hydrolysed. Conversely, ethanoate from sodium ethanoate accepts a proton from water.',
        '0.05 mol dm⁻³ ඇමෝනියම් ක්ලෝරයිඩ් ද්‍රාවණයේ සෑදෙන හයිඩ්‍රෝනියම් සාන්ද්‍රණය x ලෙස ගන්න. x කුඩා නිසා 0.05 − x වෙනුවට 0.05 ගෙන ජල විච්ඡේදන ප්‍රතිශතය පරීක්ෂා කරන්න. සෝඩියම් එතනෝඒට්හි එතනෝඒට් අයනය ජලයෙන් ප්‍රෝටෝනයක් ලබාගනී.',
        'Ka = x²/(0.05 − x) • x ≈ 5.29 × 10⁻⁶ mol dm⁻³ • pH ≈ 5.276 • 100x/0.05 ≈ 0.0106%',
      ],
      [
        'For 0.05 mol dm⁻³ sodium ethanoate, calculate Kb from Ka of ethanoic acid. The hydrolysis gives equal amounts of ethanoic acid and hydroxide. Calculate pOH first and subtract it from 14 at 25 °C.',
        '0.05 mol dm⁻³ සෝඩියම් එතනෝඒට් සඳහා එතනොයික් අම්ලයේ Ka මගින් Kb ගණනය කරන්න. ජල විච්ඡේදනයෙන් එතනොයික් අම්ලය හා හයිඩ්‍රොක්සයිඩ් සමාන ප්‍රමාණ ලැබේ. පළමුව pOH සොයා 25 °C දී 14 න් අඩු කරන්න.',
        'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ • [OH⁻] ≈ √(0.05 × 5.6 × 10⁻¹⁰) = 5.29 × 10⁻⁶ • pOH ≈ 5.276 • pH ≈ 8.724',
      ],
      [
        'Both ions of ammonium ethanoate hydrolyse. Compare the Ka of the parent weak acid and Kb of the parent weak base. Equal values give neutrality, larger Ka gives acidity and larger Kb gives basicity.',
        'ඇමෝනියම් එතනෝඒට්හි අයන දෙකම ජල විච්ඡේදනය වේ. මව් දුබල අම්ලයේ Ka හා මව් දුබල භෂ්මයේ Kb සසඳන්න. අගයන් සමාන නම් උදාසීනය. Ka වැඩි නම් ආම්ලිකය. Kb වැඩි නම් භාෂ්මිකය.',
        'CH₃COONH₄ → CH₃COO⁻ + NH₄⁺ • NH₄⁺ + CH₃COO⁻ ⇌ NH₃ + CH₃COOH',
      ],
      [
        'Apply both proton-transfer equilibria to ammonium methanoate. Methanoic acid has a larger Ka than the Kb of ammonia, so NH₄⁺ acidifies water more strongly than methanoate makes it basic.',
        'ඇමෝනියම් මෙතනෝඒට් සඳහා ප්‍රෝටෝන හුවමාරු සමතුලිතතා දෙකම සලකන්න. මෙතනොයික් අම්ලයේ Ka ඇමෝනියාහි Kb ට වඩා විශාලය. එනිසා මෙතනෝඒට්හි භාෂ්මික බලපෑමට වඩා ඇමෝනියම්හි ආම්ලික බලපෑම වැඩිය.',
        'HCOO⁻ + H₂O ⇌ HCOOH + OH⁻ • NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ • pH ≈ ½(pKw + pKa − pKb)',
      ],
      [
        'A buffer limits pH changes on adding a little strong acid or base. In an ethanoic acid and sodium ethanoate buffer, the common ethanoate ion suppresses dissociation. Added H⁺ is consumed by ethanoate and OH⁻ by the acid.',
        'ස්වාරක්ෂක ද්‍රාවණයකට ප්‍රබල අම්ල හෝ භෂ්ම ස්වල්පයක් එක් කළත් pH වෙනස සුළුය. එතනොයික් අම්ලය හා සෝඩියම් එතනෝඒට් මිශ්‍රණයේ පොදු එතනෝඒට් අයනය විඝටනය අඩු කරයි. එකතු කළ H⁺ එතනෝඒට් මගින් ද OH⁻ අම්ලය මගින් ද ඉවත් වේ.',
        'CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O • CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O',
      ],
      [
        'Rearrange the acid equilibrium to obtain the Henderson–Hasselbalch expression. Use concentrations or moles in the same final volume. After adding strong acid, subtract its moles from the salt and add them to the acid before taking the ratio.',
        'අම්ල සමතුලිතතාව නැවත සකසා හෙන්ඩර්සන්–හැසල්බාල්ක් සම්බන්ධය ලියන්න. එකම අවසන් පරිමාවේ සාන්ද්‍රණ හෝ මවුල භාවිත කළ හැකිය. ප්‍රබල අම්ල එකතු කළ පසු අනුපාතය ගැනීමට පෙර එහි මවුල ලවණයෙන් අඩු කර අම්ලයට එකතු කරන්න.',
        'pH = pKa + log₁₀(n(CH₃COO⁻)/n(CH₃COOH)) • n(A⁻) = n(HA) ⇒ pH = pKa',
      ],
      [
        'In a basic buffer of ammonia and ammonium chloride, ammonia removes added acid and ammonium removes added hydroxide. The common NH₄⁺ ion suppresses ammonia ionisation. Calculate pOH from the salt to base ratio.',
        'ඇමෝනියා හා ඇමෝනියම් ක්ලෝරයිඩ් භාෂ්මික ස්වාරක්ෂකයේ ඇමෝනියා එකතු කළ අම්ලය ද ඇමෝනියම් එකතු කළ හයිඩ්‍රොක්සයිඩ් ද ඉවත් කරයි. පොදු NH₄⁺ අයනය ඇමෝනියා අයනීකරණය අඩු කරයි. ලවණය හා භෂ්මය අතර අනුපාතයෙන් pOH සොයන්න.',
        'NH₃ + H₃O⁺ → NH₄⁺ + H₂O • NH₄⁺ + OH⁻ → NH₃ + H₂O • pOH = pKb + log₁₀([NH₄⁺]/[NH₃])',
      ],
      [
        'Blood is buffered near pH 7.4 by carbonic acid and hydrogencarbonate. Dissolved carbon dioxide supplies carbonic acid. Hydrogencarbonate takes up extra H⁺, while carbonic acid neutralises added base. Buffer capacity is finite.',
        'රුධිරයේ කාබොනික් අම්ලය හා හයිඩ්‍රජන්කාබනේට් pH අගය 7.4 ආසන්නයේ ස්ථාවර කරයි. දියවූ කාබන් ඩයොක්සයිඩ් කාබොනික් අම්ලය සපයයි. හයිඩ්‍රජන්කාබනේට් අතිරේක H⁺ භාරගනී. අම්ලය එකතු වූ භෂ්ම උදාසීන කරයි. ස්වාරක්ෂක ධාරිතාව සීමිතය.',
        'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ • H₂CO₃ + OH⁻ → HCO₃⁻ + H₂O',
      ],
      [
        'A weak acid indicator has differently coloured molecular and ionic forms. In acid, H⁺ shifts the equilibrium towards HIn. The acid colour predominates when HIn is at least ten times as concentrated as In⁻.',
        'දුබල අම්ල දර්ශකයක අණුක හා අයනික ආකාරවල වර්ණ වෙනස්ය. ආම්ලික මාධ්‍යයේ H⁺ නිසා සමතුලිතතාව HIn දෙසට යයි. HIn සාන්ද්‍රණය In⁻ මෙන් දස ගුණයක් හෝ වැඩි නම් අම්ල වර්ණය ප්‍රමුඛ වේ.',
        'HIn ⇌ H⁺ + In⁻ • KIn = [H⁺][In⁻]/[HIn] • pH ≤ pKIn − 1',
      ],
      [
        'Base removes H⁺ so the In⁻ colour dominates above pKIn + 1. At equal concentrations the two colours blend. An indicator changes colour across a range of about two pH units.',
        'භෂ්මය H⁺ ඉවත් කරන නිසා pKIn + 1 ඉක්මවූ විට In⁻ වර්ණය ප්‍රමුඛ වේ. සාන්ද්‍රණ සමාන විට වර්ණ මිශ්‍රව පෙනේ. දර්ශකයේ වර්ණ විපර්යාස පරාසය pH ඒකක දෙකක් පමණ වේ.',
        'pH = pKIn + log₁₀([In⁻]/[HIn]) • 1:10 → 1:1 → 10:1 • pKIn − 1 → pKIn → pKIn + 1',
      ],
      [
        'Titrate 25.0 cm³ of 0.100 mol dm⁻³ HCl with NaOH of equal concentration. At 24.5 cm³, 0.05 mmol H⁺ remains in 49.5 cm³. At 25.5 cm³, 0.05 mmol OH⁻ remains in 50.5 cm³. Divide excess moles by total volume.',
        '0.100 mol dm⁻³ HCl 25.0 cm³ සමාන සාන්ද්‍රණයේ NaOH සමග අනුමාපනය කරන්න. 24.5 cm³ දී 49.5 cm³ තුළ H⁺ 0.05 mmol ඉතිරිය. 25.5 cm³ දී 50.5 cm³ තුළ OH⁻ 0.05 mmol ඉතිරිය. අතිරික්ත මවුල මුළු පරිමාවෙන් බෙදන්න.',
        'HCl + NaOH → NaCl + H₂O • pH ≈ 3.00 • pOH ≈ 3.00',
      ],
      [
        'At the strong acid–strong base equivalence point, 25 cm³ NaOH exactly neutralises 25 cm³ HCl. The curve passes through pH 7 at 25 °C and rises from about 3 to 11 in only 1 cm³. Several indicator intervals fit this steep section.',
        'ප්‍රබල අම්ල හා ප්‍රබල භෂ්ම තුල්‍යතා ලක්ෂ්‍යයේදී NaOH 25 cm³ මගින් HCl 25 cm³ හරියටම උදාසීන වේ. 25 °C දී වක්‍රය pH 7 හරහා යයි. 1 cm³ තුළ pH 3 සිට 11 දක්වා ඉහළ යන බැවින් දර්ශක කිහිපයක් සුදුසුය.',
        'Methyl orange 3.1–4.4 • Bromothymol blue 6.0–7.6 • Phenolphthalein 8.3–10',
      ],
      [
        'Adding HCl to NaOH gives a falling curve with the same equivalence pH. Replacing NaOH by aqueous ammonia produces ammonium chloride at equivalence. Equal 25 cm³ portions of 0.10 mol dm⁻³ solutions yield 2.5 mmol salt in 50 cm³.',
        'NaOH වෙත HCl එකතු කළ විට එම තුල්‍යතා pH අගයම ඇති පහළ යන වක්‍රයක් ලැබේ. NaOH වෙනුවට ජලීය ඇමෝනියා යෙදූ විට තුල්‍යතාවේදී ඇමෝනියම් ක්ලෝරයිඩ් සෑදේ. 0.10 mol dm⁻³ ද්‍රාවණ දෙකෙන් 25 cm³ බැගින් ගත් විට 50 cm³ තුළ ලවණය 2.5 mmol ඇත.',
        'NH₃ + HCl → NH₄Cl • [NH₄⁺] ≈ 0.050 mol dm⁻³',
      ],
      [
        'At equivalence of HCl and ammonia, NH₄⁺ undergoes acidic hydrolysis. Set the equilibrium concentrations of NH₃ and H₃O⁺ equal to x. Solve using the conjugate acid constant. Equivalence is acidic even though all HCl has reacted.',
        'HCl හා ඇමෝනියා තුල්‍යතාවේදී NH₄⁺ ආම්ලික ජල විච්ඡේදනයට ලක්වේ. NH₃ හා H₃O⁺ සමතුලිත සාන්ද්‍රණ x ලෙස ගන්න. සංයුග්ම අම්ල නියතය යොදා විසඳන්න. සියලු HCl ප්‍රතික්‍රියා කළත් තුල්‍යතාව ආම්ලිකය.',
        'Ka = Kw/Kb ≈ 5.6 × 10⁻¹⁰ = x²/(0.050 − x) • x ≈ 5.29 × 10⁻⁶ • pH ≈ 5.28',
      ],
      [
        'When ammonia is added to strong acid, the rapid pH change is roughly 3–7. Methyl red or methyl orange can signal the endpoint. Beyond equivalence the mixture contains ammonia and ammonium ions, forming a buffer.',
        'ප්‍රබල අම්ලයට ඇමෝනියා එක් කරන විට ශීඝ්‍ර pH වෙනස ආසන්නව 3–7 අතරය. මෙතිල් රතු හෝ මෙතිල් ඔරේන්ජ් මගින් අන්ත ලක්ෂ්‍යය දැක්විය හැකිය. තුල්‍යතාව ඉක්මවූ පසු ඇමෝනියා හා ඇමෝනියම් අයන ස්වාරක්ෂකයක් සාදයි.',
        'Methyl red 4.4–6.2 • NH₃/NH₄⁺ • pOH = pKb + log₁₀([NH₄⁺]/[NH₃])',
      ],
      [
        'In the reverse titration start with 0.10 mol dm⁻³ ammonia. Estimate hydroxide from Kb. Added HCl first forms a buffer, then an acidic equivalence solution. Excess strong acid controls the final falling part of the curve.',
        'ප්‍රතිවිරුද්ධ අනුමාපනයේදී 0.10 mol dm⁻³ ඇමෝනියාහි හයිඩ්‍රොක්සයිඩ් සාන්ද්‍රණය Kb මගින් සොයන්න. HCl එක් කරන විට පළමුව ස්වාරක්ෂකයක් ද පසුව ආම්ලික තුල්‍යතා ද්‍රාවණයක් ද ලැබේ. අවසාන කොටස අතිරික්ත අම්ලය මත රඳා පවතී.',
        '[OH⁻] ≈ √(1.8 × 10⁻⁵ × 0.10) = 1.34 × 10⁻³ • pOH ≈ 2.87 • pH ≈ 11.13',
      ],
      [
        'For 25 cm³ of 0.10 mol dm⁻³ ethanoic acid before adding NaOH, let α be the fraction ionised. Both hydrogen and ethanoate concentrations are 0.10α. The small value of Ka allows the approximation 1 − α ≈ 1.',
        'NaOH එක් කිරීමට පෙර 0.10 mol dm⁻³ එතනොයික් අම්ලය 25 cm³ සඳහා අයනීකරණ භාගය α ලෙස ගන්න. හයිඩ්‍රජන් හා එතනෝඒට් සාන්ද්‍රණ දෙකම 0.10α වේ. Ka කුඩා නිසා 1 − α ≈ 1 ගත හැකිය.',
        'Ka = 0.10α²/(1 − α) = 1.8 × 10⁻⁵ • [H⁺] ≈ 1.34 × 10⁻³ • pH ≈ 2.87',
      ],
      [
        'At equivalence, 2.5 mmol ethanoic acid reacts with 2.5 mmol NaOH to form sodium ethanoate in 50 cm³. Hydrolysis of the ethanoate ion releases hydroxide. Use Kw/Ka for its base constant.',
        'තුල්‍යතාවේදී එතනොයික් අම්ලය 2.5 mmol හා NaOH 2.5 mmol ප්‍රතික්‍රියා කර 50 cm³ තුළ සෝඩියම් එතනෝඒට් සාදයි. එතනෝඒට් ජල විච්ඡේදනයෙන් හයිඩ්‍රොක්සයිඩ් ලැබේ. භෂ්ම නියතය සඳහා Kw/Ka ගන්න.',
        'CH₃COOH + NaOH → CH₃COONa + H₂O • c = 0.0025/0.050 = 0.050 mol dm⁻³ • Kb ≈ 5.6 × 10⁻¹⁰',
      ],
      [
        'The ethanoate solution at equivalence has pH about 8.72. The steep section of the weak acid–strong base curve spans roughly pH 7–10. Phenolphthalein changes from colourless to pink in this region.',
        'තුල්‍යතාවේදී එතනෝඒට් ද්‍රාවණයේ pH අගය 8.72 පමණ වේ. දුබල අම්ල හා ප්‍රබල භෂ්ම වක්‍රයේ ශීඝ්‍ර වෙනස pH 7–10 අතරය. ෆීනෝල්ෆ්තැලීන් මෙහි අවර්ණ සිට රෝස පැහැයට හැරේ.',
        '[OH⁻] ≈ √(0.050 × 5.6 × 10⁻¹⁰) • pOH ≈ 5.28 • pH ≈ 8.72',
      ],
      [
        'Adding ethanoic acid to NaOH reverses the curve. Past equivalence the remaining acid and its salt form a buffer. For equal amounts of ethanoic acid and ammonia the salt is ammonium ethanoate and the parent Ka and Kb are similar.',
        'NaOH වෙත එතනොයික් අම්ලය එක් කළ විට වක්‍රය පහළ යයි. තුල්‍යතාවෙන් පසු අතිරික්ත අම්ලය හා එහි ලවණය ස්වාරක්ෂකයක් සාදයි. එතනොයික් අම්ලය හා ඇමෝනියා සම මවුල ගත් විට මව් Ka හා Kb ආසන්නව සමාන බැවින් ඇමෝනියම් එතනෝඒට් ද්‍රාවණය උදාසීනයට ආසන්නය.',
        'CH₃COOH + NH₃ ⇌ CH₃COO⁻ + NH₄⁺ • Ka ≈ Kb ≈ 1.8 × 10⁻⁵',
      ],
      [
        'Weak acid–weak base titration has a gradual pH change even near equivalence. A visual indicator gives an uncertain endpoint. For strong acid with strong base the jump is broad, with weak base it lies lower, and for weak acid with strong base it lies higher.',
        'දුබල අම්ල හා දුබල භෂ්ම අනුමාපනයේ තුල්‍යතාව අසල පවා pH වෙනස ක්‍රමිකය. වර්ණ දර්ශකයකින් නිශ්චිත අන්ත ලක්ෂ්‍යයක් නොලැබේ. ප්‍රබල දෙකක pH පරාසය පුළුල්ය. දුබල භෂ්මයක් ගත් විට පරාසය පහළට ද දුබල අම්ලයක් ගත් විට ඉහළට ද යයි.',
        'HCl/NaOH ≈ 7 • HCl/NH₃ ≈ 5.3 • CH₃COOH/NaOH ≈ 8.7 • CH₃COOH/NH₃ ≈ 7',
      ],
      [
        'Diluting both titration solutions equally reduces the vertical pH jump while preserving their equivalence volume ratio. Choose an indicator whose transition lies inside this rapid change. Consider the acid and base strengths, concentrations and equivalence pH.',
        'අනුමාපන ද්‍රාවණ දෙකම සමානව තනුක කළ විට තුල්‍යතා පරිමා අනුපාතය එලෙසම තිබුණත් සිරස් pH වෙනස කුඩා වේ. අම්ල හා භෂ්ම ප්‍රබලතාව, සාන්ද්‍රණ සහ තුල්‍යතා pH සලකා ශීඝ්‍ර වෙනස තුළ වර්ණය මාරුවන දර්ශකයක් තෝරන්න.',
        '0.1 → 0.01 → 0.001 mol dm⁻³ • HCl + NaOH → NaCl + H₂O',
      ],
    ],
  },
  {
    title: ['Solubility product · Ksp', 'ද්‍රාව්‍යතා ගුණිතය'],
    unit: 12,
    pages: [
      [
        'Electrical conductivity in melts and aqueous solutions indicates mobile ions. Ionic solids have fixed ions. Strong electrolytes dissociate extensively, weak electrolytes only partly. Strong acid–base pairs share the same net neutralisation reaction and similar enthalpy.',
        'විලීන තත්ත්වයේ හා ජලීය ද්‍රාවණවල විද්‍යුත් සන්නායකතාව චලනය විය හැකි අයන පවතින බව පෙන්වයි. ඝන අයනික දැලිසක අයන ස්ථිරය. ප්‍රබල විද්‍යුත් විච්ඡේද්‍ය බොහෝ දුරටත් දුබල ඒවා අර්ධවත් විඝටනය වේ. ප්‍රබල අම්ල හා භෂ්මවල ශුද්ධ උදාසීනකරණ ප්‍රතික්‍රියාව එකමය.',
        'H⁺(aq) + OH⁻(aq) → H₂O(l) • ΔH ≈ −57.3 kJ mol⁻¹',
      ],
      [
        'Crystal structure and characteristic ion colours provide evidence for ions. For calcium hydroxide, separate clear saturated solution from excess solid at constant temperature. A 25 cm³ portion neutralised by V cm³ of 0.01 mol dm⁻³ HCl has hydroxide concentration c.',
        'ස්ඵටික ව්‍යුහය හා ලාක්ෂණික අයන වර්ණ අයන පැවැත්මට සාක්ෂි වේ. නියත උෂ්ණත්වයේදී කැල්සියම් හයිඩ්‍රොක්සයිඩ් සංතෘප්ත ද්‍රාවණය අතිරික්ත ඝනයෙන් වෙන් කරන්න. එයින් 25 cm³ උදාසීන කිරීමට 0.01 mol dm⁻³ HCl පරිමාව V cm³ නම් හයිඩ්‍රොක්සයිඩ් සාන්ද්‍රණය c සොයන්න.',
        'Ca(OH)₂ ⇌ Ca²⁺ + 2OH⁻ • c = 0.01V/25 • [Ca²⁺] = c/2 • Ksp = c³/2',
      ],
      [
        'A common OH⁻ ion from sodium hydroxide reduces calcium hydroxide solubility. Compare 0.1, 0.01 and 0.001 mol dm⁻³ NaOH. Subtract the original NaOH concentration b from the total measured hydroxide c to obtain the hydroxide from the solid.',
        'සෝඩියම් හයිඩ්‍රොක්සයිඩ් සපයන පොදු OH⁻ අයනය කැල්සියම් හයිඩ්‍රොක්සයිඩ් ද්‍රාව්‍යතාව අඩු කරයි. 0.1, 0.01 හා 0.001 mol dm⁻³ NaOH ද්‍රාවණ සසඳන්න. ඝනයෙන් ලැබුණු හයිඩ්‍රොක්සයිඩ් සෙවීමට මැනූ මුළු සාන්ද්‍රණය c වෙතින් මුල් NaOH සාන්ද්‍රණය b අඩු කරන්න.',
        '[Ca²⁺] = (c − b)/2 • Ksp = (c − b)c²/2',
      ],
      [
        'Solubility depends on temperature, solute, solvent, common ions and reactions that remove ions. The solubility product is the product of equilibrium ion concentrations raised to their stoichiometric powers in a saturated solution. Omit the pure solid.',
        'ද්‍රාව්‍යතාව උෂ්ණත්වය, ද්‍රාව්‍යයේ හා ද්‍රාවකයේ ස්වභාවය, පොදු අයන හා අයන ඉවත් කරන ප්‍රතික්‍රියා මත රඳා පවතී. සංතෘප්ත ද්‍රාවණයේ අයන සාන්ද්‍රණ අදාළ සංගුණක බලවලට නංවා ගුණ කළ විට ද්‍රාව්‍යතා ගුණිතය ලැබේ. සංශුද්ධ ඝනය ඇතුළත් නොකරන්න.',
        'Ca(OH)₂ → s, 2s • Ksp = s(2s)² = 4s³ = 4 × 10⁻¹² • s = 10⁻⁴ mol dm⁻³',
      ],
      [
        'For calcium hydroxide of molar solubility 2 × 10⁻⁴, calculate both ion concentrations before substitution. Compare the current ionic product Q with Ksp at the same temperature. A common ion alters solubility while Ksp remains fixed for the same solvent and temperature.',
        'කැල්සියම් හයිඩ්‍රොක්සයිඩ් මවුලික ද්‍රාව්‍යතාව 2 × 10⁻⁴ නම් පළමුව අයන සාන්ද්‍රණ දෙකම සොයන්න. අයනික ගුණිතය Q හා Ksp සසඳන්න. Q අඩු නම් අසංතෘප්තය. සමාන නම් සංතෘප්තය. වැඩි නම් අවක්ෂේප වේ. එකම ද්‍රාවකයේ නියත උෂ්ණත්වයේ පොදු අයනයෙන් Ksp වෙනස් නොවේ.',
        'Ksp = (2 × 10⁻⁴)(4 × 10⁻⁴)² = 3.2 × 10⁻¹¹ mol³ dm⁻⁹ • Q < Ksp unsaturated • Q = Ksp saturated • Q > Ksp precipitation',
      ],
      [
        'Selective precipitation separates cations. Group I chlorides AgCl, PbCl₂ and Hg₂Cl₂ precipitate in dilute chloride. Excess chloride can complex lead. At low sulfide concentration in acid, very insoluble group II sulfides precipitate, including black PbS, CuS and HgS and yellow CdS.',
        'තෝරාගත් අවක්ෂේපණයෙන් කැටායන වෙන් කරයි. තනුක ක්ලෝරයිඩ් හමුවේ I කාණ්ඩයේ AgCl, PbCl₂ හා Hg₂Cl₂ අවක්ෂේප වේ. අතිරික්ත ක්ලෝරයිඩ් සමග ඊයම් සංකීර්ණ සෑදිය හැකිය. ආම්ලික මාධ්‍යයේ අඩු සල්ෆයිඩ් සාන්ද්‍රණයකදී පවා II කාණ්ඩයේ කළු PbS, CuS, HgS හා කහ CdS අවක්ෂේප වේ.',
        'Ag⁺ + Cl⁻ → AgCl(s) • PbCl₂ + 2Cl⁻ ⇌ [PbCl₄]²⁻ • Bi₂S₃ • SnS • SnS₂ • Sb₂S₃ • As₂S₃',
      ],
      [
        'Acid suppresses the two stages of H₂S ionisation. In group III analysis the NH₄Cl/ammonia buffer controls OH⁻. Iron(III), aluminium and chromium(III) hydroxides exceed their Ksp values at a hydroxide concentration low enough to leave other cations in solution.',
        'අම්ලය H₂S අයනීකරණ පියවර දෙකම අඩු කරයි. III කාණ්ඩ විශ්ලේෂණයේදී NH₄Cl හා ඇමෝනියා ස්වාරක්ෂකය OH⁻ පාලනය කරයි. අනෙක් කැටායන ද්‍රාවණයේ පවතින අඩු OH⁻ සාන්ද්‍රණයකදී පවා යකඩ(III), ඇලුමිනියම් හා ක්‍රෝමියම්(III) හයිඩ්‍රොක්සයිඩ් අවක්ෂේප වේ.',
        'H₂S ⇌ H⁺ + HS⁻ ⇌ 2H⁺ + S²⁻ • [S²⁻] = Ka₁Ka₂[H₂S]/[H⁺]² • M³⁺ + 3OH⁻ → M(OH)₃',
      ],
      [
        'Base raises free sulfide concentration, precipitating group IV ZnS (white), MnS (pink), CoS and NiS (black). Group V calcium, strontium and barium form white carbonates. For solubility calculations multiply molar solubility s by each ion coefficient before raising to powers.',
        'භාෂ්මික මාධ්‍යයේ සල්ෆයිඩ් සාන්ද්‍රණය වැඩිවීමෙන් IV කාණ්ඩයේ සුදු ZnS, රෝස MnS හා කළු CoS, NiS අවක්ෂේප වේ. V කාණ්ඩයේ කැල්සියම්, ස්ට්‍රොන්ෂියම් හා බේරියම් සුදු කාබනේට සාදයි. බලවලට නැංවීමට පෙර මවුලික ද්‍රාව්‍යතාව s එක් එක් අයනයේ සංගුණකයෙන් ගුණ කරන්න.',
        'A₂X₃ → Ksp = (2s)²(3s)³ = 108s⁵ ≈ 1.1 × 10⁻²³ ⇒ s ≈ 10⁻⁵ • ML₂ → s = 0.0024/(60 × 0.1) = 4 × 10⁻⁴ ⇒ Ksp = 4s³ = 2.56 × 10⁻¹⁰',
      ],
    ],
  },
  {
    title: ['Phase equilibrium', 'කලාප සමතුලිතතාව'],
    unit: 12,
    pages: [
      [
        'In a closed vessel some liquid molecules have enough kinetic energy to escape from the surface. As vapour accumulates, condensation accelerates. Dynamic equilibrium occurs when evaporation and condensation rates match. Heating increases the fraction of energetic molecules and the equilibrium pressure.',
        'සංවෘත භාජනයක ද්‍රව පෘෂ්ඨයේ ප්‍රමාණවත් චාලක ශක්තියක් ඇති අණු වාෂ්ප වෙයි. වාෂ්ප එකතුවන විට ඝනීභවන ශීඝ්‍රතාව වැඩිවේ. වාෂ්පීභවන හා ඝනීභවන ශීඝ්‍රතා සමාන වූ විට ගතික සමතුලිතතාව ලැබේ. උෂ්ණත්වය වැඩි කරන විට ශක්තිය වැඩි අණු භාගයත් පීඩනයත් වැඩිවේ.',
        'A(l) ⇌ A(g) • T₁ > T₂ ⇒ P₁ > P₂',
      ],
      [
        'Saturated vapour pressure is the pressure of vapour in equilibrium with its liquid at a given temperature. It rises nonlinearly with temperature. Boiling starts when vapour pressure matches external pressure. Lowering external pressure lowers the boiling point.',
        'දී ඇති උෂ්ණත්වයක ද්‍රවය සමග සමතුලිත වාෂ්පයේ පීඩනය සංතෘප්ත වාෂ්ප පීඩනයයි. එය උෂ්ණත්වය සමග රේඛීය නොවන ලෙස වැඩිවේ. වාෂ්ප පීඩනය බාහිර පීඩනයට සමාන වූ විට ද්‍රවය නටයි. බාහිර පීඩනය අඩු කළ විට තාපාංකය අඩුවේ.',
        'Pᵥₐₚ(Tᵦ) = Pₑₓₜ • 1 atm = 760 mmHg',
      ],
      [
        'Read normal boiling points at the intersection of vapour pressure curves with the 1 atm line. Stronger intermolecular attractions lower vapour pressure. Hydrogen bonding makes ethanol boil above diethyl ether despite its lower molar mass. Greater molecular size generally strengthens dispersion forces.',
        'වාෂ්ප පීඩන වක්‍රය 1 atm රේඛාව හමුවන උෂ්ණත්වය සාමාන්‍ය තාපාංකයයි. අන්තර් අණුක ආකර්ෂණ ප්‍රබල විට වාෂ්ප පීඩනය අඩුය. එතනෝල්හි මවුලික ස්කන්ධය අඩු වුවත් හයිඩ්‍රජන් බන්ධන නිසා එහි තාපාංකය ඩයිඑතිල් ඊතර්වලට වඩා වැඩිය. අණුව විශාල වන විට සාමාන්‍යයෙන් විසරණ බල වැඩිවේ.',
        'C₂H₅OC₂H₅ ≈ 34.6 °C • C₂H₅OH ≈ 78 °C • H₂O = 100 °C',
      ],
      [
        'Above the critical temperature a gas cannot be liquefied by pressure alone. In the pressure–temperature diagram of water, the sublimation, fusion and vaporisation boundaries meet at the triple point. The liquid–vapour boundary ends at the critical point. The ice–water line slopes backwards because ice is less dense.',
        'අවධි උෂ්ණත්වයට ඉහළදී පීඩනයෙන් පමණක් වායුවක් ද්‍රව කළ නොහැකිය. ජලයේ පීඩන හා උෂ්ණත්ව රූපසටහනේ ඌර්ධ්වපාතන, විලයන හා වාෂ්පීභවන වක්‍ර ත්‍රික ලක්ෂ්‍යයේදී හමුවේ. ද්‍රව වාෂ්ප වක්‍රය අවධි ලක්ෂ්‍යයෙන් අවසන් වේ. අයිස් ඝනත්වය අඩු නිසා අයිස් ජල රේඛාවේ අනුක්‍රමණය ඍණය.',
        'H₂O triple point 273.16 K, ≈ 0.006 atm • Tc ≈ 647 K (H₂O), 405 K (NH₃), 304 K (CO₂)',
      ],
      [
        'Raoult’s law states that each volatile component of an ideal solution contributes a partial pressure equal to its liquid mole fraction times its pure vapour pressure at the same temperature. Distinguish liquid fractions x from vapour fractions y. Total pressure follows Dalton’s law.',
        'රවුල් නියමය අනුව පරිපූර්ණ ද්‍රාවණයක එක් එක් වාෂ්පශීලී සංඝටකයේ ආංශික පීඩනය එම උෂ්ණත්වයේ එහි සංශුද්ධ වාෂ්ප පීඩනය හා ද්‍රව මවුල භාගයේ ගුණිතයයි. ද්‍රව මවුල භාග x හා වාෂ්ප මවුල භාග y වෙන් කර හඳුනාගන්න. මුළු පීඩනය සඳහා ඩෝල්ටන් නියමය යොදන්න.',
        'pA = xA pA° • pB = xB pB° • P = pA + pB • xA + xB = yA + yB = 1',
      ],
      [
        'For component A, evaporation rate is proportional to its liquid mole fraction and condensation rate to its partial pressure. Equate the rates at equilibrium. For pure A, xA is one, identifying the proportionality constant as its pure vapour pressure.',
        'A සංඝටකයේ වාෂ්පීභවන ශීඝ්‍රතාව ද්‍රවයේ A මවුල භාගයටත් ඝනීභවන ශීඝ්‍රතාව ආංශික පීඩනයටත් සමානුපාතිකය. සමතුලිතතාවේදී ශීඝ්‍රතා සමාන කරන්න. සංශුද්ධ A සඳහා xA එකක් බැවින් සමානුපාතිකතා නියතය සංශුද්ධ වාෂ්ප පීඩනයයි.',
        'k₁xA = k₂pA • pA = (k₁/k₂)xA • k₁/k₂ = pA°',
      ],
      [
        'In an ideal binary mixture, attractions A–A, B–B and A–B are similar. Mixing produces negligible volume or enthalpy change. The partial pressures and their sum vary linearly with liquid composition. The total pressure line connects the two pure-component pressures.',
        'පරිපූර්ණ ද්වි සංඝටක මිශ්‍රණයක A–A, B–B හා A–B ආකර්ෂණ ආසන්නව සමානය. මිශ්‍ර කිරීමේදී පරිමා හා එන්තැල්පි වෙනස නොගිණිය හැකිය. ආංශික පීඩන හා ඒවායේ එකතුව ද්‍රව සංයුතිය සමග රේඛීයව වෙනස් වේ. මුළු පීඩන රේඛාව සංශුද්ධ සංඝටක පීඩන දෙක යා කරයි.',
        'ΔHmix ≈ 0 • ΔVmix ≈ 0 • P = pB° + (pA° − pB°)xA • C₆H₆/C₆H₅CH₃',
      ],
      [
        'Positive deviation from Raoult’s law arises when unlike attractions are weaker. Molecules escape more readily. The pressure curve lies above the ideal line and the boiling temperature is lower. Mixing often absorbs heat and expands the liquid. A large deviation may give a minimum-boiling azeotrope.',
        'අසමාන අණු අතර ආකර්ෂණ දුබල වූ විට රවුල් නියමයෙන් ධන අපගමනයක් ඇතිවේ. අණු පහසුවෙන් වාෂ්ප වන නිසා පීඩන වක්‍රය පරිපූර්ණ රේඛාවට ඉහළින් පිහිටයි. තාපාංකය අඩුය. මිශ්‍ර කිරීමේදී බොහෝවිට තාපය අවශෝෂණය වී පරිමාව වැඩිවේ. විශාල අපගමනයකදී අවම තාපාංක ස්ථිරතාපී මිශ්‍රණයක් සෑදිය හැකිය.',
        'P > xA pA° + xB pB° • CH₃COCH₃/CS₂ • C₂H₅OH/C₆H₆',
      ],
      [
        'Negative deviation results from strong unlike attractions such as hydrogen bonding between propanone and chloroform. Vapour pressure lies below the ideal line. Mixing often releases heat and reduces volume. A large deviation may produce a maximum-boiling azeotrope.',
        'ප්‍රොපනෝන් හා ක්ලෝරොෆෝම් අතර හයිඩ්‍රජන් බන්ධන වැනි ප්‍රබල විෂම අණුක ආකර්ෂණ නිසා ඍණ අපගමනයක් ඇතිවේ. වාෂ්ප පීඩනය පරිපූර්ණ රේඛාවට පහළය. මිශ්‍ර කිරීමේදී බොහෝවිට තාපය පිටවී පරිමාව අඩුවේ. විශාල අපගමනයකදී උපරිම තාපාංක ස්ථිරතාපී මිශ්‍රණයක් සෑදිය හැකිය.',
        'P < xA pA° + xB pB° • CH₃COCH₃/CHCl₃ • H₂O/HCl',
      ],
      [
        'Simple distillation separates a volatile liquid from a nonvolatile solute or a much less volatile liquid. The thermometer bulb measures vapour at the side arm. Vapour condenses in the Liebig condenser, with cooling water entering below and leaving above. The receiver collects distillate.',
        'සරල ආසවනයෙන් වාෂ්පශීලී ද්‍රවයක් වාෂ්පශීලී නොවන ද්‍රාව්‍යයකින් හෝ ඉතා අඩු වාෂ්පශීලී ද්‍රවයකින් වෙන් කරයි. උෂ්ණත්වමාන බල්බය පැති නළය අසල වාෂ්ප උෂ්ණත්වය මනියි. ලීබිග් ශීතකයේ පහළින් සිසිල් ජලය ඇතුළු වී ඉහළින් පිටවේ. ඝනීභවනය වූ ආසවය ග්‍රාහකයට එකතු වේ.',
        '',
      ],
      [
        'Fractional distillation separates miscible volatile liquids of close boiling points. The fractionating column is hotter at the bottom. Repeated condensation and evaporation enrich rising vapour in the more volatile component. The less volatile component returns towards the flask.',
        'භාගික ආසවනයෙන් ආසන්න තාපාංක ඇති මිශ්‍ර වන වාෂ්පශීලී ද්‍රව වෙන් කරයි. භාගික ආසවන කුලුනේ පහළ උෂ්ණත්වය වැඩිය. නැවත නැවත ඝනීභවනය හා වාෂ්පීභවනය නිසා ඉහළ යන වාෂ්පයේ වඩා වාෂ්පශීලී සංඝටකයේ ප්‍රතිශතය වැඩිවේ. අඩු වාෂ්පශීලී සංඝටකය බැලුනය දෙසට ගලා එයි.',
        'pA° > pB° ⇒ Tᵦ(A) < Tᵦ(B) ⇒ yA > xA',
      ],
      [
        'Combine Raoult’s and Dalton’s laws to calculate the vapour composition. On a temperature–composition diagram a horizontal line joins coexisting liquid and vapour. Condense that vapour and repeat. Each ideal stage multiplies the A to B mole ratio by the relative volatility at that temperature.',
        'රවුල් හා ඩෝල්ටන් නියම එක් කර වාෂ්ප සංයුතිය ගණනය කරන්න. උෂ්ණත්ව සංයුති රූපසටහනේ තිරස් රේඛාවක් සමතුලිත ද්‍රව හා වාෂ්ප සංයුති යා කරයි. එම වාෂ්පය ඝනීභවනය කර ක්‍රියාව නැවත කරන්න. සෑම පරිපූර්ණ පියවරකදීම A හා B මවුල අනුපාතය එම උෂ්ණත්වයේ සාපේක්ෂ වාෂ්පශීලීතාවෙන් ගුණ වේ.',
        'yA = xA pA°/P • yA/yB = (pA°/pB°)(xA/xB) • α = pA°/pB° • yA = αxA/[1 + (α − 1)xA]',
      ],
    ],
  },
  {
    title: ['Electrochemistry', 'විද්‍යුත් රසායනය'],
    unit: 13,
    pages: [
      [
        'An electrode connects an electronic conductor to an electrolyte. A metal dipped in a solution of its own ions can dissolve as cations or receive ions deposited as metal. Charge separation at this interface establishes an electrode potential.',
        'ඉලෙක්ට්‍රෝඩයක් ඉලෙක්ට්‍රෝන සන්නායකයක් හා විද්‍යුත් විච්ඡේද්‍යයක් සම්බන්ධ කරයි. තම අයන සහිත ද්‍රාවණයක ගිල්වූ ලෝහයකින් කැටායන ද්‍රාවණයට යාම හෝ අයන ලෝහය ලෙස තැන්පත් වීම සිදුවේ. අතුරු මුහුණතේ ආරෝපණ වෙන්වීමෙන් ඉලෙක්ට්‍රෝඩ විභවයක් ඇතිවේ.',
        'Mⁿ⁺ + ne⁻ ⇌ M(s) • Zn²⁺ + 2e⁻ ⇌ Zn • Ag⁺ + e⁻ ⇌ Ag',
      ],
      [
        'Write electrode reactions as reductions for comparison. A metal–insoluble salt electrode responds to the salt anion. The calomel reference consists of mercury in contact with mercury(I) chloride and KCl of known concentration.',
        'සැසඳීම සඳහා ඉලෙක්ට්‍රෝඩ ප්‍රතික්‍රියා ඔක්සිහරණ ලෙස ලියන්න. ලෝහ හා අද්‍රාව්‍ය ලවණ ඉලෙක්ට්‍රෝඩයක් ලවණයේ ඇනායනයට සංවේදීය. කැලොමල් යොමු ඉලෙක්ට්‍රෝඩයේ රසදිය, රසදිය(I) ක්ලෝරයිඩ් හා දන්නා සාන්ද්‍රණයක KCl ස්පර්ශව පවතී.',
        'Mg²⁺ + 2e⁻ ⇌ Mg • Cu²⁺ + 2e⁻ ⇌ Cu • Hg₂Cl₂(s) + 2e⁻ ⇌ 2Hg(l) + 2Cl⁻',
      ],
      [
        'A silver wire coated with AgCl in KCl forms a silver–silver chloride reference. A gas electrode uses an inert conductor in contact with the gas and its ions. Platinised platinum provides a large surface for the reversible hydrogen reaction.',
        'KCl තුළ ඇති AgCl ආලේපිත රිදී කම්බිය රිදී හා රිදී ක්ලෝරයිඩ් යොමු ඉලෙක්ට්‍රෝඩයයි. වායු ඉලෙක්ට්‍රෝඩයක නිෂ්ක්‍රිය සන්නායකය වායුව හා එහි අයන සමග ස්පර්ශ වේ. ප්ලැටිනම් කළු ආලේපයෙන් හයිඩ්‍රජන් ප්‍රතික්‍රියාවට වැඩි පෘෂ්ඨයක් ලැබේ.',
        'AgCl(s) + e⁻ ⇌ Ag(s) + Cl⁻ • 2H⁺ + 2e⁻ ⇌ H₂(g) • Cl₂ + 2e⁻ ⇌ 2Cl⁻',
      ],
      [
        'In a redox electrode, inert platinum transfers electrons between dissolved oxidised and reduced species. A salt bridge connects half-cells, maintaining charge balance by ion migration and limiting mixing. Choose an electrolyte whose ions do not react with the half-cell solutions.',
        'ඔක්සිකරණ ඔක්සිහරණ ඉලෙක්ට්‍රෝඩයක නිෂ්ක්‍රිය ප්ලැටිනම් ද්‍රාවණයේ විශේෂ අතර ඉලෙක්ට්‍රෝන හුවමාරුවට ඉඩ දෙයි. ලවණ සේතුව අර්ධ කෝෂ සම්බන්ධ කර අයන සංක්‍රමණයෙන් ආරෝපණ තුලනය රකින අතර මිශ්‍රවීම සීමා කරයි. අර්ධ කෝෂ සමග ප්‍රතික්‍රියා නොකරන ලවණයක් තෝරන්න.',
        'Fe³⁺ + e⁻ ⇌ Fe²⁺ • Pt, Fe³⁺/Fe²⁺ • KNO₃ • KCl',
      ],
      [
        'Measure standard reduction potential relative to the standard hydrogen electrode assigned 0 V. Use a high-resistance voltmeter with the half-cells connected by a salt bridge. A test electrode acting as the cathode against hydrogen has positive reduction potential.',
        'සම්මත ඔක්සිහරණ විභවය මනින්නේ 0 V ලෙස නියම කළ සම්මත හයිඩ්‍රජන් ඉලෙක්ට්‍රෝඩයට සාපේක්ෂවය. ලවණ සේතුවකින් අර්ධ කෝෂ සම්බන්ධ කර ඉහළ ප්‍රතිරෝධී වෝල්ට්මීටරයක් භාවිත කරයි. හයිඩ්‍රජන් ඉලෙක්ට්‍රෝඩයට සාපේක්ෂව කැතෝඩය වන පරීක්ෂණ ඉලෙක්ට්‍රෝඩයේ විභවය ධනය.',
        'Pt, H₂(g), H⁺(aq) • 298 K • p(H₂) = 1 bar • a(H⁺) = 1 • E° = 0.00 V',
      ],
      [
        'Read the electrochemical series as standard reduction potentials in volts. A more positive value favours reduction and identifies a stronger oxidant on the left of the half-equation. A more negative value identifies a stronger reductant on the right.',
        'විද්‍යුත් රසායනික ශ්‍රේණියේ අගයන් වෝල්ට්වලින් දක්වන සම්මත ඔක්සිහරණ විභවය. වඩා ධන අගයකදී ඔක්සිහරණ ප්‍රවණතාව වැඩි අතර අර්ධ සමීකරණයේ වම් විශේෂය වඩා ප්‍රබල ඔක්සිකාරකයකි. වඩා ඍණ අගයකදී දකුණු විශේෂය වඩා ප්‍රබල ඔක්සිහාරකයකි.',
        'Li⁺/Li −3.05 • K⁺/K −2.93 • Ca²⁺/Ca −2.87 • Na⁺/Na −2.71 • Mg²⁺/Mg −2.37 • Al³⁺/Al −1.66 • Zn²⁺/Zn −0.76 • Fe²⁺/Fe −0.44 • Pb²⁺/Pb −0.13 • H⁺/H₂ 0 • Cu²⁺/Cu +0.34 • Ag⁺/Ag +0.80 • Cl₂/Cl⁻ +1.36 • F₂/F⁻ +2.87',
      ],
      [
        'For a galvanic cell write oxidation at the negative anode on the left and reduction at the positive cathode on the right. Single and double vertical lines denote phase boundaries and a salt bridge. Subtract reduction potentials without multiplying them by balancing coefficients.',
        'ගැල්වානික කෝෂයක වම්පස ඍණ ඇනෝඩයේ ඔක්සිකරණය ද දකුණුපස ධන කැතෝඩයේ ඔක්සිහරණය ද ලියන්න. තනි සිරස් ඉර කලාප සීමාවකි. ද්විත්ව ඉර ලවණ සේතුවයි. තුලනයේ සංගුණකවලින් විභව ගුණ නොකර ඔක්සිහරණ විභව දෙකේ වෙනස සොයන්න.',
        'Zn(s) │ Zn²⁺(aq) ║ Cu²⁺(aq) │ Cu(s) • E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 1.10 V',
      ],
      [
        'In a Daniell cell zinc dissolves, electrons pass through the outer circuit to copper, and copper ions deposit. Anions move towards the zinc compartment and cations towards copper. Measure emf at negligible current. An opposing voltage can stop or reverse the current.',
        'ඩැනියෙල් කෝෂයේ සින්ක් දියවී ඉලෙක්ට්‍රෝන බාහිර පරිපථයෙන් තඹ වෙත ගමන් කරයි. තඹ අයන තැන්පත් වේ. ඇනායන සින්ක් අර්ධ කෝෂයටත් කැටායන තඹ අර්ධ කෝෂයටත් ගමන් කරයි. ධාරාව නොගිණිය හැකි විට විද්‍යුත්ගාමක බලය මනියි. විරුද්ධ විභවයකින් ධාරාව නැවැත්වීමට හෝ ආපසු හැරවීමට හැකිය.',
        'Zn → Zn²⁺ + 2e⁻ • Cu²⁺ + 2e⁻ → Cu • Zn + Cu²⁺ → Zn²⁺ + Cu',
      ],
      [
        'Electrolysis uses electrical energy to drive redox change. Reduction occurs at the negative cathode and oxidation at the positive anode. Aqueous CuSO₄ deposits copper. A copper anode dissolves whereas an inert anode evolves oxygen. Concentrated brine produces hydrogen at the cathode, molten NaCl produces sodium.',
        'විද්‍යුත් විච්ඡේදනයේදී විදුලි ශක්තියෙන් රෙඩොක්ස් ප්‍රතික්‍රියාව සිදු කරයි. ඍණ කැතෝඩයේ ඔක්සිහරණයත් ධන ඇනෝඩයේ ඔක්සිකරණයත් වේ. ජලීය CuSO₄ වලින් තඹ තැන්පත්වේ. තඹ ඇනෝඩයක් දියවන අතර නිෂ්ක්‍රිය ඇනෝඩයක ඔක්සිජන් පිටවේ. සාන්ද්‍ර ලුණු ද්‍රාවණයෙන් කැතෝඩයේ හයිඩ්‍රජන් ද විලීන NaCl වලින් සෝඩියම් ද ලැබේ.',
        '2H₂O → O₂ + 4H⁺ + 4e⁻ • 2H₂O + 2e⁻ → H₂ + 2OH⁻ • 2Cl⁻ → Cl₂ + 2e⁻ • Na⁺ + e⁻ → Na',
      ],
      [
        'Faraday’s laws relate deposited mass to charge and equivalent molar mass. One mole of electrons carries approximately 96,485 C. For constant current I over t seconds, use the number z of electrons per metal ion. Plating quality depends on current density, temperature, pH, concentration and surface cleanliness.',
        'ෆැරඩේ නියම අනුව තැන්පත් ස්කන්ධය ආරෝපණයට හා M/z ට සමානුපාතිකය. ඉලෙක්ට්‍රෝන මවුලයක ආරෝපණය ආසන්නව 96,485 C වේ. තත්පර t ක් පුරා නියත ධාරාව I හා එක් අයනයකට අවශ්‍ය ඉලෙක්ට්‍රෝන ගණන z ගන්න. ආලේපනයේ ගුණය ධාරා ඝනත්වය, උෂ්ණත්වය, pH, සාන්ද්‍රණය හා පෘෂ්ඨ පිරිසිදුකම මත රඳා පවතී.',
        'F = eNₐ • Q = It • n(e⁻) = Q/F • m = MIt/(zF)',
      ],
      [
        'A soluble plating anode replenishes metal ions as they are removed at the cathode. Anodising thickens the protective oxide layer on aluminium by making it the anode. Electroforming builds a metal shell on a shaped conducting surface and separates the shell from the mould.',
        'ද්‍රාව්‍ය ඇනෝඩය කැතෝඩයේදී ඉවත්වන ලෝහ අයන නැවත සපයයි. ඇනෝඩීකරණයේදී ඇලුමිනියම් ඇනෝඩය කර එහි ආරක්ෂිත ඔක්සයිඩ් ස්තරය ඝන කරයි. විද්‍යුත් හැඩගැන්වීමේදී සන්නායක අච්චුව මත ලෝහ ස්තරයක් තැන්පත් කර පසුව එය අච්චුවෙන් වෙන් කරයි.',
        'Cu(s) → Cu²⁺ + 2e⁻ • Cu²⁺ + 2e⁻ → Cu(s)',
      ],
      [
        'Rusting of iron needs both oxygen and water. Iron oxidises to Fe²⁺ while dissolved oxygen is reduced to OH⁻. Iron(II) hydroxide is further oxidised to iron(III) compounds and hydrated iron(III) oxide. Dry air and oxygen-free water are comparison conditions.',
        'යකඩ මල බැඳීමට ඔක්සිජන් හා ජලය දෙකම අවශ්‍යය. යකඩ Fe²⁺ බවට ඔක්සිකරණය වෙද්දී දියවූ ඔක්සිජන් OH⁻ බවට ඔක්සිහරණය වේ. යකඩ(II) හයිඩ්‍රොක්සයිඩ් තවදුරටත් ඔක්සිකරණය වී යකඩ(III) සංයෝග හා සජල යකඩ(III) ඔක්සයිඩ් සාදයි. වියළි වාතය හා ඔක්සිජන් රහිත ජලය යොදා සසඳයි.',
        'Fe → Fe²⁺ + 2e⁻ • O₂ + 2H₂O + 4e⁻ → 4OH⁻ • Fe²⁺ + 2OH⁻ → Fe(OH)₂ • 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃ • Fe₂O₃·xH₂O',
      ],
      [
        'Under a water drop the oxygen-poor centre acts as an anode and iron dissolves. The oxygen-rich edge is cathodic and forms hydroxide. Electrons travel through the iron, ions move through the water and a rust ring forms where the products meet. Salt increases conductivity.',
        'ජල බිඳුවක ඔක්සිජන් අඩු මධ්‍යය ඇනෝඩය වී යකඩ දියවේ. ඔක්සිජන් වැඩි දාරය කැතෝඩය වී හයිඩ්‍රොක්සයිඩ් සාදයි. ඉලෙක්ට්‍රෝන යකඩ හරහා ද අයන ජලය හරහා ද ගමන් කරයි. ඵල හමුවන තැන මල වළල්ලක් සෑදේ. ලවණ ජලයේ සන්නායකතාව වැඩි කරයි.',
        'Fe²⁺ + 2OH⁻ → Fe(OH)₂(s)',
      ],
      [
        'A ferricyanide indicator shows Fe²⁺ near anodic areas in blue. Contact with copper or tin can accelerate corrosion at exposed iron. A more reactive magnesium or zinc sacrificial anode protects iron by making it the cathode. Paint, grease and electroplating provide barriers.',
        'ෆෙරිසයනයිඩ් දර්ශකය ඇනෝඩීය ප්‍රදේශයේ Fe²⁺ නිල් පැහැයෙන් පෙන්වයි. තඹ හෝ ටින් ස්පර්ශයෙන් නිරාවරණ යකඩ විඛාදනය වේගවත් විය හැකිය. වඩා ක්‍රියාශීලී මැග්නීසියම් හෝ සින්ක් බිලි ඇනෝඩයක් යකඩ කැතෝඩය කර ආරක්ෂා කරයි. තීන්ත, ග්‍රීස් හා විද්‍යුත් ලෝහාලේපනය බාධක ලෙස ක්‍රියා කරයි.',
        'Zn → Zn²⁺ + 2e⁻ • Mg → Mg²⁺ + 2e⁻',
      ],
      [
        'In silver or copper electroplating the article is the cathode. Metal ions gain electrons there, while the corresponding metal anode loses mass. With equal current efficiency the anode loss matches the deposit. Contrast a spontaneous galvanic cell with an electrolytic cell driven by a DC supply.',
        'රිදී හෝ තඹ විද්‍යුත් ලෝහාලේපනයේ භාණ්ඩය කැතෝඩයයි. එහිදී ලෝහ අයන ඉලෙක්ට්‍රෝන ලබාගන්නා අතර ලෝහ ඇනෝඩයේ ස්කන්ධය අඩුවේ. ධාරා කාර්යක්ෂමතා සමාන නම් අඩුවූ හා තැන්පත් වූ ස්කන්ධ සමානය. ගැල්වානික කෝෂය ස්වයංසිද්ධව විදුලිය නිපදවයි. විද්‍යුත් විච්ඡේදන කෝෂයට බාහිර සරල ධාරා සැපයුමක් අවශ්‍යය.',
        'Ag⁺ + e⁻ → Ag • Ag → Ag⁺ + e⁻ • Cu²⁺ + 2e⁻ → Cu • Cu → Cu²⁺ + 2e⁻',
      ],
    ],
  },
  {
    title: ['Environmental chemistry', 'පාරිසරික රසායනය'],
    unit: 14,
    pages: [
      [
        'Dry air is mainly nitrogen and oxygen, with argon and trace gases. Water vapour varies with place and time. Near the ground the troposphere contains most weather and mixing. Above it lies the stratosphere, where ozone absorbs ultraviolet light. Distinguish volume percentages from mass percentages.',
        'වියළි වාතයේ ප්‍රධාන වශයෙන් නයිට්‍රජන් හා ඔක්සිජන් ද ආගන් හා අංශුමාත්‍ර වායු ද ඇත. ජල වාෂ්ප ප්‍රමාණය ස්ථානය හා කාලය අනුව වෙනස් වේ. පොළොව ආසන්න පරිවර්තී ගෝලයේ කාලගුණ වෙනස්කම් සිදුවේ. ඉහළ අපරිවර්තී ගෝලයේ ඕසෝන් පාරජම්බුල කිරණ අවශෝෂණය කරයි. පරිමා ප්‍රතිශත හා ස්කන්ධ ප්‍රතිශත වෙන්කර හඳුනාගන්න.',
        'N₂ ≈ 78% • O₂ ≈ 21% • Ar ≈ 0.93% • CO₂ ≈ 0.04% • Ne, He, Kr, Xe, CH₄, H₂',
      ],
      [
        'About 70% of Earth’s surface is covered by water. Most is saline. Much of the small freshwater fraction is frozen or underground. Oxygen and silicon dominate the crust by mass, while the whole Earth has a much greater proportion of iron. The table compares crust and bulk Earth.',
        'පෘථිවි පෘෂ්ඨයෙන් 70% පමණ ජලයෙන් වැසී ඇත. බහුතරය ලවණ ජලයයි. මිරිදියෙන් වැඩි කොටස අයිස් හෝ භූගත ජලය ලෙස ඇත. කබොලේ ස්කන්ධයෙන් ඔක්සිජන් හා සිලිකන් වැඩි අතර සමස්ත පෘථිවියේ යකඩ ප්‍රතිශතය වැඩිය. පළමු අගය කබොල සඳහාය. දෙවැන්න මුළු පෘථිවිය සඳහාය.',
        'O 46.71/29.3% • Si 27.69/14.9% • Al 8.07/2.4% • Fe 5.05/36.9% • Ca 3.65/3.0% • Na 2.75/0.6% • Mg 2.08/7.4%',
      ],
      [
        'In the carbon cycle plants fix atmospheric CO₂ by photosynthesis. Feeding transfers carbon to animals. Respiration, decomposition and combustion return CO₂. Oceans exchange dissolved CO₂ with air. Carbonate sediments, fossil fuels and biomass store carbon over different timescales.',
        'කාබන් චක්‍රයේ ශාක ප්‍රභාසංස්ලේෂණයෙන් වායුගෝලීය CO₂ තිර කරයි. ආහාර ඔස්සේ කාබන් සතුන්ට ලැබේ. ශ්වසනය, වියෝජනය හා දහනය CO₂ නැවත මුදාහරියි. සාගර හා වායුගෝලය අතර CO₂ හුවමාරු වේ. කාබනේට අවසාදිත, පොසිල ඉන්ධන හා ජෛව ස්කන්ධය විවිධ කාල පරාස සඳහා කාබන් ගබඩා කරයි.',
        '6CO₂ + 6H₂O ⇌ C₆H₁₂O₆ + 6O₂ • CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻',
      ],
      [
        'Photosynthesis replenishes atmospheric oxygen. Aerobic respiration, decay, combustion and oxidation of minerals consume it. Water and carbon dioxide link the oxygen cycle with carbon and water cycles. Oxygen also exchanges between atmosphere and natural waters.',
        'ප්‍රභාසංස්ලේෂණයෙන් වායුගෝලයේ ඔක්සිජන් නැවත පිරේ. ස්වායු ශ්වසනය, වියෝජනය, දහනය හා ඛනිජ ඔක්සිකරණය ඔක්සිජන් වැය කරයි. ජලය හා කාබන් ඩයොක්සයිඩ් මගින් ඔක්සිජන් චක්‍රය ජල හා කාබන් චක්‍ර සමග සම්බන්ධ වේ. වාතය හා ජලාශ අතර ද ඔක්සිජන් හුවමාරු වේ.',
        'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O • 4Fe + 3O₂ → 2Fe₂O₃',
      ],
      [
        'Nitrogen fixation by Rhizobium and Azotobacter, lightning and industrial processes supplies combined nitrogen. Decomposition returns ammonium. Nitrosomonas oxidises ammonium to nitrite, then Nitrobacter oxidises nitrite to nitrate. Plants assimilate nitrate. Denitrification returns nitrogen to air.',
        'රයිසෝබියම් හා ඇසොටොබැක්ටර් බැක්ටීරියා, අකුණු හා කාර්මික ක්‍රියා මගින් නයිට්‍රජන් තිර වේ. වියෝජනයෙන් ඇමෝනියම් ලැබේ. නයිට්‍රොසොමොනාස් ඇමෝනියම් නයිට්‍රයිට් බවටත් නයිට්‍රොබැක්ටර් නයිට්‍රයිට් නයිට්‍රේට් බවටත් ඔක්සිකරණය කරයි. ශාක නයිට්‍රේට් උකහා ගනී. ඩීනයිට්‍රීකරණයෙන් N₂ වාතයට යයි.',
        'N₂ → NH₃ → NH₄⁺ → NO₂⁻ → NO₃⁻ → N₂ • 2NH₄⁺ + 3O₂ → 2NO₂⁻ + 4H⁺ + 2H₂O • 2NO₂⁻ + O₂ → 2NO₃⁻',
      ],
      [
        'Water circulates through evaporation, transpiration, condensation, precipitation, infiltration and runoff. Deforestation and urban surfaces change these flows. Air pollutants include CO from incomplete combustion, sulfur oxides from sulfur-containing fuels and nitrogen oxides from high-temperature combustion.',
        'වාෂ්පීභවනය, උත්ස්වේදනය, ඝනීභවනය, වර්ෂණය, පොළොවට කාන්දු වීම හා මතුපිට ගලායාම මගින් ජල චක්‍රය සිදුවේ. වන විනාශය හා නගර මතුපිට මේවා වෙනස් කරයි. අසම්පූර්ණ දහනයෙන් CO ද සල්ෆර් සහිත ඉන්ධනවලින් සල්ෆර් ඔක්සයිඩ ද ඉහළ උෂ්ණත්ව දහනයෙන් නයිට්‍රජන් ඔක්සයිඩ ද වායු දූෂක ලෙස ලැබේ.',
        '2C + O₂ → 2CO • S + O₂ → SO₂ • N₂ + O₂ ⇌ 2NO • 2NO + O₂ → 2NO₂',
      ],
      [
        'The greenhouse effect arises because incoming short-wave radiation warms the surface, which emits infrared radiation. Water vapour, CO₂, CH₄ and other gases absorb and re-emit infrared radiation. The natural effect keeps Earth warm. Increasing long-lived greenhouse gases enhances warming.',
        'හරිතාගාර ආචරණයේදී කෙටි තරංග සූර්ය විකිරණයෙන් උණු වූ පෘෂ්ඨය අධෝරක්ත විකිරණ නිකුත් කරයි. ජල වාෂ්ප, CO₂, CH₄ ඇතුළු වායු එම විකිරණ අවශෝෂණය කර නැවත නිකුත් කරයි. ස්වාභාවික ආචරණය පෘථිවිය උණුසුම්ව තබයි. දිගු කල් පවතින හරිතාගාර වායු වැඩිවීම ගෝලීය උණුසුම ඉහළ නංවයි.',
        'H₂O • CO₂ • CH₄ • N₂O • O₃ • CFC',
      ],
      [
        'Fossil fuel use and forest loss raise atmospheric CO₂. Dissolved CO₂ makes ordinary rain mildly acidic, around pH 5.6. Oxidation of sulfur and nitrogen oxides produces sulfuric and nitric acids, lowering rainwater pH further. Sulfur dioxide can also be oxidised in cloud droplets.',
        'පොසිල ඉන්ධන දහනය හා වන විනාශය වායුගෝලීය CO₂ වැඩි කරයි. දියවූ CO₂ නිසා සාමාන්‍ය වැසි ජලය pH 5.6 ආසන්නයේ ආම්ලිකය. සල්ෆර් හා නයිට්‍රජන් ඔක්සයිඩ ඔක්සිකරණයෙන් සල්ෆියුරික් හා නයිට්‍රික් අම්ල සෑදී අම්ල වැසි ඇතිවේ. වලාකුළු ජල බිඳිති තුළ ද SO₂ ඔක්සිකරණය විය හැකිය.',
        '2SO₂ + O₂ → 2SO₃ • SO₃ + H₂O → H₂SO₄ • SO₂ + H₂O₂ → H₂SO₄ • 4NO₂ + O₂ + 2H₂O → 4HNO₃',
      ],
      [
        'Acid rain acidifies lakes, leaches calcium and magnesium from soils, increases mobility of aluminium ions and erodes carbonate stone. Limestone, magnesite and dolomite consume acid. One proton per carbonate forms hydrogencarbonate and a second releases carbon dioxide.',
        'අම්ල වැසි ජලාශ ආම්ලික කර පසෙන් කැල්සියම් හා මැග්නීසියම් සෝදා හරියි. ඇලුමිනියම් අයන සංචලනය වැඩිකර කාබනේට පාෂාණ ඛාදනය කරයි. හුණුගල්, මැග්නසයිට් හා ඩොලමයිට් අම්ල උදාසීන කරයි. එක් ප්‍රෝටෝනයෙන් හයිඩ්‍රජන්කාබනේට් ද දෙවැන්නෙන් කාබන් ඩයොක්සයිඩ් ද ලැබේ.',
        'CaCO₃ + H⁺ → Ca²⁺ + HCO₃⁻ • MgCO₃ + 2H⁺ → Mg²⁺ + CO₂ + H₂O • CaMg(CO₃)₂ + 4H⁺ → Ca²⁺ + Mg²⁺ + 2CO₂ + 2H₂O',
      ],
      [
        'In photochemical smog, sunlight splits NO₂ and atomic oxygen forms ozone with O₂ and a third body M. Hydrocarbon-derived radicals convert NO to NO₂ without using ozone, so ozone builds up. Other secondary pollutants include peroxyacetyl nitrate and aldehydes. Sunlight and stagnant air favour accumulation.',
        'ප්‍රකාශ රසායනික ධූමිකාවේදී හිරු එළියෙන් NO₂ බිඳී ලැබෙන පරමාණුක ඔක්සිජන් O₂ හා තෙවන අංශුවක් M සමග ඕසෝන් සාදයි. හයිඩ්‍රොකාබන මුක්ත ඛණ්ඩ ඕසෝන් වැය නොකර NO සිට NO₂ සාදන බැවින් ඕසෝන් එකතු වේ. පෙරොක්සිඇසිටයිල් නයිට්‍රේට් හා ඇල්ඩිහයිඩ ද සෑදේ. හිරු එළිය හා නිසල වාතය මෙයට හිතකරය.',
        'NO₂ + hν → NO + O • O + O₂ + M → O₃ + M • NO + O₃ → NO₂ + O₂ • PAN',
      ],
      [
        'Stratospheric ozone absorbs ultraviolet radiation. Oxygen photolysis supplies atoms for ozone formation. Ozone photolysis also releases oxygen atoms. Chlorine radicals released from CFCs catalyse ozone removal because chlorine is regenerated. The net change converts ozone and atomic oxygen to O₂.',
        'අපරිවර්තී ගෝලයේ ඕසෝන් පාරජම්බුල විකිරණ උරාගනී. O₂ ප්‍රකාශ විච්ඡේදනයෙන් ඕසෝන් සෑදීමට පරමාණු ලැබේ. O₃ ප්‍රකාශ විච්ඡේදනයෙන් ද ඔක්සිජන් පරමාණු ලැබේ. CFC වලින් ලැබෙන ක්ලෝරීන් මුක්ත ඛණ්ඩ නැවත ජනනය වන බැවින් ඕසෝන් ක්ෂය වීම උත්ප්‍රේරණය කරයි. ශුද්ධ ඵලය O₂ ය.',
        'O₂ + hν → 2O • O + O₂ + M → O₃ + M • O₃ + hν → O₂ + O • Cl· + O₃ → ClO· + O₂ • ClO· + O → Cl· + O₂ • O₃ + O → 2O₂',
      ],
      [
        'Energy conservation, lower fossil fuel use and forest protection reduce net CO₂ emissions. Photosynthesis stores carbon. Incomplete combustion of hydrocarbons gives carbon monoxide. Compare the oxygen requirement and carbon products of complete and incomplete combustion of butane.',
        'බලශක්ති සංරක්ෂණය, පොසිල ඉන්ධන භාවිතය අඩු කිරීම හා වනාන්තර ආරක්ෂාව ශුද්ධ CO₂ විමෝචනය අඩු කරයි. ප්‍රභාසංස්ලේෂණයෙන් කාබන් ගබඩා වේ. හයිඩ්‍රොකාබන අසම්පූර්ණ දහනයෙන් කාබන් මොනොක්සයිඩ් සෑදේ. බියුටේන් පූර්ණ හා අසම්පූර්ණ දහනයේ ඔක්සිජන් අවශ්‍යතාව හා කාබන් ඵල සසඳන්න.',
        '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ • 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O • C₄H₁₀ + 6O₂ → 3CO₂ + CO + 5H₂O',
      ],
      [
        'Fuel-rich mixtures increase CO formation. Temperature and oxygen availability affect NOₓ formation. Flue-gas scrubbers remove SO₂ with limestone or lime. Calcium sulfite oxidises to gypsum. Magnesium oxide and sodium sulfite systems can regenerate the absorbent.',
        'ඉන්ධන බහුල මිශ්‍රණවල CO සෑදීම වැඩිය. උෂ්ණත්වය හා ඔක්සිජන් ප්‍රමාණය NOₓ සෑදීමට බලපායි. දුම් වායු පිරිසිදු කිරීමේදී හුණුගල් හෝ හුණු SO₂ අවශෝෂණය කරයි. කැල්සියම් සල්ෆයිට් ඔක්සිකරණයෙන් ජිප්සම් සෑදේ. මැග්නීසියම් ඔක්සයිඩ් හා සෝඩියම් සල්ෆයිට් පද්ධතිවල අවශෝෂකය නැවත ලබාගත හැකිය.',
        'CaCO₃ + SO₂ → CaSO₃ + CO₂ • CaO + SO₂ → CaSO₃ • 2CaSO₃ + O₂ + 4H₂O → 2CaSO₄·2H₂O • MgO + SO₂ ⇌ MgSO₃ • Na₂SO₃ + H₂O + SO₂ ⇌ 2NaHSO₃',
      ],
      [
        'A three-way catalytic converter in a petrol vehicle reduces nitrogen oxides to nitrogen while oxidising CO and unburnt hydrocarbons to CO₂ and water. Platinum, palladium and rhodium provide catalytic surfaces. The converter works best once warm with the air–fuel ratio near the stoichiometric value.',
        'පෙට්‍රල් වාහනයක ත්‍රිමාර්ග උත්ප්‍රේරක පරිවර්තකය නයිට්‍රජන් ඔක්සයිඩ නයිට්‍රජන් බවට ඔක්සිහරණය කරන අතර CO හා නොදැවුණු හයිඩ්‍රොකාබන CO₂ හා ජලය බවට ඔක්සිකරණය කරයි. ප්ලැටිනම්, පැලේඩියම් හා රෝඩියම් උත්ප්‍රේරක පෘෂ්ඨ සපයයි. උණුසුම් වූ විට හා වාත ඉන්ධන අනුපාතය ස්ටොයිකියෝමිතික අගය අසල විට ක්‍රියාව වඩාත් හොඳය.',
        '2NO + 2CO → N₂ + 2CO₂ • 2CO + O₂ → 2CO₂ • C₇H₁₆ + 11O₂ → 7CO₂ + 8H₂O',
      ],
    ],
  },
]
