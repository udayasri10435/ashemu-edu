import type { ChemistryBook } from './model'

export const books: ChemistryBook[] = [
  {
    title: ['Atomic structure', 'පරමාණුක ව්‍යුහය'],
    unit: 1,
    pages: [
      [
        'Matter occupies space and has mass. The same particles can form a closely packed solid, a mobile liquid or a widely spaced gas. Heating increases motion and may overcome attractions. Melting and vaporisation take in heat. Freezing and condensation release heat. In each change the identities of the particles remain the same.',
        'පදාර්ථයට ස්කන්ධයක් හා පරිමාවක් ඇත. ඝනයේ අංශු ළඟින් ඇසිරේ. ද්‍රවයේ ඒවා ලිස්සා යයි. වායුවේ දුරින් පිහිටයි. රත් කළ විට චලිතය වැඩි වේ. විලයනය හා වාෂ්පීකරණයේදී තාපය අවශෝෂණය වේ. හිමායනය හා ඝනීභවනයේදී තාපය පිට වේ. මේ කිසිදු අවස්ථා විපර්යාසයකදී අංශු වර්ගය වෙනස් නොවේ.',
        'solid ⇌ liquid ⇌ gas • H₂O(s) ⇌ H₂O(l) ⇌ H₂O(g)',
      ],
      [
        "A solid retains shape and volume. A liquid retains volume but takes the container's shape. A gas fills the available space. In a crystal the particles vibrate about regular positions. In solids strong attractions hold neighbours together. In liquids the particles are still close but can change neighbours. In a gas random motion carries particles across the container between collisions.",
        'ඝනයේ හැඩය හා පරිමාව නියතය. ද්‍රවයට නියත පරිමාවක් ඇති අතර බඳුනේ හැඩය ගනී. වායුව බඳුන පුරා පැතිරේ. ස්ඵටිකයක අංශු නියමිත ස්ථාන වටා කම්පනය වේ. ඝනයේ ප්‍රබල ආකර්ෂණ නිසා අසල්වැසි අංශු එක්ව පවතී. ද්‍රවයේ ළඟින් ඇති අංශුවලට අසල්වැසියන් වෙනස් කළ හැකිය. වායුවේ අංශු ගැටුම් අතරතුර අහඹු දිශාවලට ගමන් කරයි.',
        '',
      ],
      [
        'Large gaps make gases compressible, less dense and quick to diffuse. Liquids diffuse more slowly. In solids strong attractions restrict movement and diffusion is usually very slow. Pressure can squeeze gas particles closer. A solid or liquid has little free space to lose, so its volume changes very little. At a fixed temperature diffusion mixes particles without stirring.',
        'අංශු අතර හිස් ඉඩ වැඩි නිසා වායුවල සම්පීඩ්‍යතාව හා විසරණ වේගය වැඩිය. ඝනත්වය අඩුය. ද්‍රවවල විසරණය ඊට වඩා සෙමින්ද ඝනවල ඉතා සෙමින්ද සිදුවේ. පීඩනයෙන් වායු අංශු ළං කළ හැකිය. ඝන හා ද්‍රවවල හිස් ඉඩ අඩු නිසා පරිමාවේ වෙනස සුළුය. නියත උෂ්ණත්වයේදීත් කැලතීමකින් තොරව විසරණයෙන් අංශු මිශ්‍ර වේ.',
        'ρ = m/V',
      ],
      [
        'Evidence of charge in matter includes static electricity, cells and electrolysis. In the simple cell zinc releases electrons. They reach the copper surface where hydrogen ions are reduced. Ions in the bridge maintain neutrality. Rubbing two different materials transfers electrons. The material that loses electrons acquires positive charge. In the cell the external wire carries electrons from zinc to copper while hydrogen bubbles form at copper.',
        'ස්ථිති විද්‍යුතය, සරල කෝෂ හා විද්‍යුත් විච්ඡේදනය පදාර්ථයේ විද්‍යුත් ස්වභාවය පෙන්වයි. සින්ක් දෙන ඉලෙක්ට්‍රෝන තඹ වෙත ගොස් හයිඩ්‍රජන් අයන ඔක්සිහරණය කරයි. ලවණ සේතුව ආරෝපණ තුලනය කරයි. වෙනස් ද්‍රව්‍ය දෙකක් පිරිමදින විට ඉලෙක්ට්‍රෝන හුවමාරු වේ. ඉලෙක්ට්‍රෝන අහිමි ද්‍රව්‍යය ධන වේ. කෝෂයේ බාහිර කම්බිය ඔස්සේ ඉලෙක්ට්‍රෝන සින්ක් සිට තඹ වෙත යයි. තඹ මත හයිඩ්‍රජන් බුබුළු හටගනී.',
        'Zn → Zn²⁺ + 2e⁻ • 2H⁺ + 2e⁻ → H₂ • E° = 0.76 V • Zn + 2H⁺ → Zn²⁺ + H₂',
      ],
      [
        'In copper sulfate with copper electrodes, copper dissolves at the positive anode and plates the negative cathode. A low-pressure discharge tube reveals a beam from the cathode when a large voltage is applied. For each mole of copper transferred, two moles of electrons flow. With pure copper electrodes the anode mass falls as the cathode mass rises and the blue solution remains nearly unchanged.',
        'තඹ ඉලෙක්ට්‍රෝඩ සහිත තඹ සල්ෆේට් ද්‍රාවණයේ ධන ඇනෝඩය දියවේ. ඍණ කැතෝඩය මත තඹ බැඳේ. අඩු පීඩන නළයක ඉහළ වෝල්ටීයතාවකදී කැතෝඩ කිරණ හටගනී. තඹ මවුලයක් මාරු වන විට ඉලෙක්ට්‍රෝන මවුල දෙකක් ගලා යයි. ශුද්ධ තඹ ඉලෙක්ට්‍රෝඩවලදී ඇනෝඩයේ ස්කන්ධය අඩු වන තරමට කැතෝඩයේ ස්කන්ධය වැඩි වේ. ද්‍රාවණයේ නිල් පැහැය ආසන්නව නොවෙනස්ව පවතී.',
        'Cu → Cu²⁺ + 2e⁻ • Cu²⁺ + 2e⁻ → Cu',
      ],
      [
        'Cathode rays make zinc sulfide glow and cast sharp shadows. A paddle wheel moves in the beam. Electric and magnetic fields deflect the rays. Bending towards the positive plate identifies a negative charge. A metal cross between screen and cathode gives a shadow with the same outline, evidence for straight paths. A narrow beam heats the spot it strikes. The wheel demonstrates transfer of energy.',
        'කැතෝඩ කිරණ නිසා ZnS දිලිසේ. තියුණු සෙවණැලි සරල රේඛීය ගමන පෙන්වයි. පෙති රෝදය චලනය වේ. විද්‍යුත් හා චුම්බක ක්ෂේත්‍රවල අපගමනය වේ. ධන තහඩුවට නැමීම ඍණ ආරෝපණයට සාක්ෂියකි. තිරය හා කැතෝඩය අතර තැබූ ලෝහ කුරුසයක හැඩයටම සෙවණැල්ලක් ලැබීම සරල රේඛීය ගමනට සාක්ෂියකි. පටු කිරණ කදම්බය වදින තැන රත් වේ. රෝදය කරකැවීමෙන් ශක්ති හුවමාරුව පෙනේ.',
        'ZnS',
      ],
      [
        "Thomson measured the electron's charge-to-mass ratio. Millikan's oil drops gave the elementary charge. Dividing charge by the ratio gives the electron mass. Canal rays pass through holes in the cathode. Oil drops carried whole multiples of the elementary charge. An electron has the negative sign. Thomson measured the same ratio even when the tube contained a different gas.",
        'තොම්සන් ඉලෙක්ට්‍රෝනයේ ආරෝපණය හා ස්කන්ධය අතර අනුපාතය ද මිලිකන් තෙල් බිඳු මගින් මූලික ආරෝපණය ද මැනීය. ධන කිරණ සිදුරු කළ කැතෝඩය හරහා යයි. තෙල් බිඳිතිවල ආරෝපණ මූලික ආරෝපණයේ පූර්ණ සංඛ්‍යා ගුණිත විය. ඉලෙක්ට්‍රෝනයේ ලකුණ ඍණය. නළයේ වායුව වෙනස් කළත් තොම්සන්ට ලැබුණු අනුපාතය සමාන විය.',
        'e/m = 1.759 × 10¹¹ C kg⁻¹ • e = 1.602 × 10⁻¹⁹ C • m = 9.11 × 10⁻³¹ kg • 1.602 × 10⁻¹⁹ ÷ (1.759 × 10¹¹) = 9.11 × 10⁻³¹ kg • q = −ne',
      ],
      [
        'An energetic electron knocks an electron out of a gas atom. Both electrons can ionise more atoms. The resulting positive ions move towards the cathode. Their charge-to-mass ratio depends on the gas. Each collision requires sufficient energy. Repeated impacts multiply the electrons. Goldstein observed a glow behind the perforated cathode where the positive ions passed through.',
        'වේගවත් ඉලෙක්ට්‍රෝනයක් වායු පරමාණුවක ඉලෙක්ට්‍රෝනයක් ඉවත් කරයි. ඉන් ලැබෙන දෙකම තවත් පරමාණු අයනීකරණය කරයි. ධන අයන කැතෝඩයට යයි. ඒවායේ ආරෝපණ හා ස්කන්ධ අනුපාතය වායුව අනුව වෙනස් වේ. සෑම අයනීකරණ ගැටුමකටම ප්‍රමාණවත් ශක්තියක් අවශ්‍යය. නැවත නැවත ගැටීමෙන් ඉලෙක්ට්‍රෝන ගණන වැඩි වේ. ධන අයන සිදුරු තුළින් ගිය විට කැතෝඩය පිටුපස ඇති වූ දීප්තිය ගෝල්ඩ්ස්ටයින් නිරීක්ෂණය කළේය.',
        'A + e⁻ → A⁺ + 2e⁻ • A(g) → A⁺(g) + e⁻',
      ],
      [
        'Hydrogen gives the lightest singly charged positive atomic ion, the proton. Neutral atoms contain equal numbers of protons and electrons. Nuclear mass exceeding that of the protons suggested an additional neutral particle. At equal charge the smallest mass gives the largest charge-to-mass ratio. Ordinary hydrogen has a single proton and no neutron. Helium has two protons yet its common nucleus has a mass close to four proton masses.',
        'හයිඩ්‍රජන් ධන අයනය සැහැල්ලුම ඒක ආරෝපිත පරමාණුක ධන අයනයයි. උදාසීන පරමාණුවේ ප්‍රෝටෝන හා ඉලෙක්ට්‍රෝන ගණන් සමානය. අමතර න්‍යෂ්ටික ස්කන්ධය උදාසීන අංශුවක් යෝජනා කිරීමට හේතු විය. ආරෝපණ සමාන විට කුඩාම ස්කන්ධය ඇති අයනයේ ආරෝපණ හා ස්කන්ධ අනුපාතය වැඩිය. සාමාන්‍ය හයිඩ්‍රජන්හි ප්‍රෝටෝනයක් පමණි. හීලියම්හි ප්‍රෝටෝන දෙකක් තිබුණත් සුලබ න්‍යෂ්ටියේ ස්කන්ධය ප්‍රෝටෝන හතරක පමණ වේ.',
        '¹H⁺ = p⁺ • H → H⁺ + e⁻ • ⁴He²⁺ = 2p⁺ + 2n',
      ],
      [
        'Chadwick identified the neutron in radiation from beryllium struck by alpha particles. A neutron has no net charge and slightly exceeds a proton in mass. The electron is much lighter. The neutral radiation ejected protons from paraffin. Balance the nuclear equation by adding mass numbers and atomic numbers separately. Both sides have mass number 13 and charge number 6.',
        'බෙරිලියම් මත ඇල්ෆා අංශු ගැටූ විට පිටවූ විකිරණයේ නියුට්‍රෝන චැඩ්වික් හඳුනාගත්තේය. නියුට්‍රෝනය ආරෝපණ රහිතය. එහි ස්කන්ධය ප්‍රෝටෝනයට වඩා මඳක් වැඩිය. උදාසීන විකිරණයෙන් පැරෆින් ඉටිවල ප්‍රෝටෝන පිට විය. න්‍යෂ්ටික සමීකරණය තුලනයට ස්කන්ධ ක්‍රමාංක හා පරමාණුක ක්‍රමාංක වෙන වෙනම එකතු කරන්න. දෙපසම ඒවා පිළිවෙළින් 13 හා 6 වේ.',
        '⁹₄Be + ⁴₂He → ¹²₆C + ¹₀n • mₚ ≈ 1.673 × 10⁻²⁷ kg • mₙ ≈ 1.675 × 10⁻²⁷ kg • qₑ = −1.602 × 10⁻¹⁹ C • qₚ = +1.602 × 10⁻¹⁹ C • qₙ = 0 • mₑ/mₚ ≈ 1/1836',
      ],
      [
        'Identify each experiment by the particle detected and the quantity measured. Cathode rays are electrons, canal rays are positive ions, and the hydrogen nucleus is a proton. Revision answers. Dalton described matter as atoms. Thomson found the electron, Rutherford identified the positive nucleus and Chadwick discovered the neutron. Protons and neutrons are nucleons. Electrons occupy the region around the nucleus.',
        'පරීක්ෂණය හඳුනාගැනීමට සොයාගත් අංශුව හා මැනූ රාශිය සලකන්න. කැතෝඩ කිරණ ඉලෙක්ට්‍රෝන වේ. ධන කිරණ ධන අයන වේ. හයිඩ්‍රජන් න්‍යෂ්ටිය ප්‍රෝටෝනයකි. පුනරීක්ෂණ පිළිතුරු. ඩෝල්ටන් පදාර්ථය පරමාණුවලින් සෑදී ඇති බව දැක්වීය. තොම්සන් ඉලෙක්ට්‍රෝනයත් රදර්ෆඩ් ධන න්‍යෂ්ටියත් චැඩ්වික් නියුට්‍රෝනයත් හඳුනා ගත්හ. ප්‍රෝටෝන හා නියුට්‍රෝන නියුක්ලියෝන ය. ඉලෙක්ට්‍රෝන න්‍යෂ්ටිය අවට පවතී.',
        'e⁻ → −1 • p⁺ → +1 • n → 0',
      ],
      [
        "Review the evidence for universal electrons. Changing the gas or cathode leaves the electron ratio unchanged. Distinguish the charge determined by Millikan from Thomson's measurement. To identify an electron beam, look for deflection towards a positive plate. Count protons and electrons separately to determine net charge. A neutral atom can contain many charged particles.",
        'වායුව හෝ කැතෝඩය වෙනස් කළත් ඉලෙක්ට්‍රෝනයේ ආරෝපණ හා ස්කන්ධ අනුපාතය වෙනස් නොවේ. මිලිකන් මැනූ ආරෝපණය තොම්සන් මැනූ අනුපාතයෙන් වෙන්කර හඳුනාගන්න. ඉලෙක්ට්‍රෝන කදම්බයක් හඳුනාගැනීමට ධන තහඩුව දෙසට උත්ක්‍රමණය වීම බලන්න. සමස්ත ආරෝපණය සෙවීමට ප්‍රෝටෝන හා ඉලෙක්ට්‍රෝන වෙන වෙනම ගණින්න. උදාසීන පරමාණුවක් තුළ ආරෝපිත අංශු රැසක් තිබිය හැකිය.',
        'm = e ÷ (e/m) • q(ion) = (Nₚ − Nₑ)e',
      ],
      [
        'Match an observation to its inference. A straight path alone cannot establish charge. Becquerel found spontaneous radiation from uranium salts. A magnetic field separates three components. In 1896 a wrapped photographic plate darkened near a uranium salt even without sunlight. A narrow opening in a lead block collimates the rays. In a transverse field one component continues straight and the other two separate.',
        'නිරීක්ෂණය නිගමනයට ගළපන්න. සරල රේඛීය ගමනෙන් පමණක් ආරෝපණය තීරණය කළ නොහැක. බෙකරල් යුරේනියම් ලවණවල ස්වයං විකිරණය හඳුනාගත්තේය. චුම්බක ක්ෂේත්‍රයකදී වර්ග තුනක් වෙන්වේ. 1896 දී සූර්යාලෝකය රහිතව වුවද යුරේනියම් ලවණයක් ළඟ තැබූ ආවරණය කළ ඡායාරූප තහඩුව අඳුරු විය. ඊයම් කුට්ටියක පටු සිදුරකින් කදම්බය සීමා කරයි. තීර්යක් ක්ෂේත්‍රයක එක් කොටසක් කෙළින් යන අතර අනෙක් දෙක වෙන් වේ.',
        'α • β • γ',
      ],
      [
        'Alpha radiation consists of helium nuclei, beta-minus of fast electrons and gamma of high-energy photons. Gamma travels at light speed in vacuum. Alpha particles are relatively slow. A beta particle can approach light speed. Gamma radiation has no rest mass or electric charge.',
        'ඇල්ෆා කිරණ හීලියම් න්‍යෂ්ටි වේ. බීටා ඍණ කිරණ වේගවත් ඉලෙක්ට්‍රෝන වේ. ගැමා කිරණ රික්තයේ ආලෝක වේගයෙන් ගමන් කරන අධි ශක්ති ෆෝටෝන වේ. ඇල්ෆා අංශු සාපේක්ෂව සෙමින් ගමන් කරයි. බීටා අංශුවක වේගය ආලෝක වේගයට ළඟා විය හැකිය. ගැමා විකිරණයට නිශ්චල ස්කන්ධයක් හෝ ආරෝපණයක් නැත.',
        'α = ⁴₂He²⁺ • β⁻ = ⁰₋₁e • γ = hν • qα = +2e • qβ⁻ = −e • qγ = 0 • mα ≈ 4 u • mβ⁻ ≈ 0.00055 u • m₀(γ) = 0',
      ],
      [
        'In an electric field alpha curves towards the negative plate, beta-minus more strongly towards the positive plate. In a magnetic field the two bend in opposite directions. Gamma continues straight. For a beam travelling to the right with the magnetic field into the page, positive alpha bends upwards and beta-minus bends downwards. Reversing the field reverses both curves.',
        'විද්‍යුත් ක්ෂේත්‍රයේ ඇල්ෆා ඍණ තහඩුවටත් බීටා ඍණ වඩා වැඩියෙන් ධන තහඩුවටත් නැමේ. චුම්බක ක්ෂේත්‍රයේ දෙක විරුද්ධ දිශාවලට නැමේ. ගැමා කෙළින්ම යයි. දකුණට යන කදම්බයට කඩදාසිය තුළට චුම්බක ක්ෂේත්‍රය යෙදූ විට ධන ඇල්ෆා ඉහළටත් ඍණ බීටා පහළටත් හැරේ. ක්ෂේත්‍රය ආපසු හරවන විට දෙකෙහිම වක්‍රණ දිශා මාරු වේ.',
        'F = qE • r = mv/(∣q∣B) • F = ∣q∣vB',
      ],
      [
        'Paper stops alpha, thin aluminium stops most beta and thick lead attenuates gamma. Penetration increases in this order while ionisation per unit distance generally decreases. After a decay an excited daughter nucleus can release excess energy as a gamma photon. Beta-minus decay replaces one neutron with a proton and leaves the nucleon count unchanged.',
        'කඩදාසියෙන් ඇල්ෆා ද තුනී ඇලුමිනියම් පතකින් බොහෝ බීටා ද නවතී. ඝන ඊයම් ගැමා දුර්වල කරයි. විනිවිදීම වැඩි වන විට ඒකක දුරක අයනීකරණය සාමාන්‍යයෙන් අඩුවේ. ක්ෂය වීමෙන් පසු උත්තේජිත දුහිතෘ න්‍යෂ්ටියට අතිරික්ත ශක්තිය ගැමා ෆෝටෝනයක් ලෙස මුදා හැරිය හැකිය. ඍණ බීටා ක්ෂයේදී නියුට්‍රෝනයක් ප්‍රෝටෝනයකට හැරෙන නිසා නියුක්ලියෝන ගණන වෙනස් නොවේ.',
        'α < β < γ • n → p⁺ + e⁻ + ν̅ₑ • α decay · (A, Z) → (A − 4, Z − 2) • β⁻ decay · (A, Z) → (A, Z + 1) • γ emission · (A, Z) → (A, Z)',
      ],
      [
        'X-rays arise when energetic electrons slow or inner-shell vacancies are filled. Moseley related characteristic X-ray frequency to atomic number. Gamma emission originates in the nucleus. For the same characteristic line a graph of the square root of frequency against atomic number is straight. This allowed elements to be ordered by nuclear charge and gaps to be identified.',
        'වේගවත් ඉලෙක්ට්‍රෝන මන්දනයෙන් හෝ අභ්‍යන්තර කවච පුරප්පාඩු පිරීමෙන් X කිරණ ලැබේ. මෝස්ලි ලාක්ෂණික X කිරණ සංඛ්‍යාතය පරමාණුක ක්‍රමාංකයට සම්බන්ධ කළේය. ගැමා උපදින්නේ න්‍යෂ්ටියේය. එකම වර්ගයේ ලාක්ෂණික රේඛාව සඳහා සංඛ්‍යාතයේ වර්ගමූලය පරමාණුක ක්‍රමාංකයට එරෙහිව ප්‍රස්තාරගත කළ විට සරල රේඛාවක් ලැබේ. එයින් න්‍යෂ්ටික ආරෝපණය අනුව මූලද්‍රව්‍ය පෙළගස්වා හිස්තැන් හඳුනාගත හැකි විය.',
        '√ν = a(Z − b) • Z = Nₚ • ν = a²(Z − b)²',
      ],
      [
        "Thomson's 1904 model embedded electrons in diffuse positive charge. In Rutherford's scattering experiment a narrow alpha beam struck thin gold foil and scintillations located scattered particles. If positive charge were spread uniformly, each passage would cause only small changes of direction. A movable zinc sulfide screen around the foil revealed occasional flashes even on the source side.",
        'තොම්සන් ආකෘතියේ ධන ආරෝපණය පුරා ඉලෙක්ට්‍රෝන විසිරී ඇත. රදර්ෆර්ඩ් පරීක්ෂණයේ තුනී රන් පතට එල්ල කළ ඇල්ෆා අංශු විසිරීම තිරයේ දිලිසීම් මගින් හඳුනාගැනිණි. ධන ආරෝපණය ඒකාකාරව පැතිරුණේ නම් ගමන් දිශාවේ කුඩා වෙනස්කම් පමණක් අපේක්ෂා කෙරේ. පත්‍රය වටා ගෙන යා හැකි සින්ක් සල්ෆයිඩ් තිරයේ ප්‍රභවය පැත්තේත් ඉඳහිට ආලෝක තිත් දිස් විය.',
        'Au • ZnS',
      ],
      [
        'Most alpha particles passed straight through empty space. Small deviations indicate repulsion. Very rare backward scattering requires a tiny, massive positive centre. A near head-on approach gives the largest deflection. On a distant path the electrostatic repulsion is weak. The light electrons cannot account for an alpha particle reversing direction.',
        'බොහෝ ඇල්ෆා අංශු හිස් අවකාශය හරහා කෙළින්ම ගියේය. සුළු අපගමනය විකර්ෂණය ද ඉතා කලාතුරකින් ආපසු හැරීම කුඩා බරැති ධන කේන්ද්‍රයක් ද පෙන්වයි. න්‍යෂ්ටියට මුහුණට මුහුණ ලංවීමේදී විශාලම උත්ක්‍රමණය ලැබේ. ඈත මාර්ගයකදී විද්‍යුත් විකර්ෂණය දුබලය. සැහැල්ලු ඉලෙක්ට්‍රෝන මගින් ඇල්ෆා අංශුවක් ආපසු හැරීම පැහැදිලි කළ නොහැකිය.',
        'r(atom) ≈ 10⁻¹⁰ m • r(nucleus) ≈ 10⁻¹⁵–10⁻¹⁴ m',
      ],
      [
        'Rutherford placed electrons around a compact nucleus. Classical theory predicts an orbiting charge radiates energy and spirals inwards. This fails to explain stable atoms or discrete spectra. In the nuclear model almost all mass and all positive charge are in the nucleus. Attraction between nucleus and electrons supplies the inward force. Changing direction continuously counts as acceleration even at constant speed.',
        'රදර්ෆර්ඩ් ආකෘතියේ ඉලෙක්ට්‍රෝන න්‍යෂ්ටිය වටා යයි. සම්භාව්‍ය නියම අනුව ඒවා ශක්තිය විමෝචනය කර න්‍යෂ්ටියට වැටිය යුතුය. එමගින් ස්ථායීතාව හෝ රේඛා වර්ණාවලි පැහැදිලි නොවේ. න්‍යෂ්ටික ආකෘතිය අනුව ස්කන්ධයෙන් වැඩි කොටසත් මුළු ධන ආරෝපණයත් න්‍යෂ්ටිය තුළය. න්‍යෂ්ටිය හා ඉලෙක්ට්‍රෝන අතර ආකර්ෂණයෙන් කේන්ද්‍රාභිසාරී බලය ලැබේ. වේගය නියත වුවද දිශාව වෙනස් වීම ත්වරණයකි.',
        '',
      ],
      [
        'Isotopes have equal proton numbers but different neutron counts. Protium, deuterium and tritium contain zero, one and two neutrons respectively. Their chemistry is similar, their masses differ. The neutral atoms in each set have identical electronic configurations. Protium and deuterium are stable. Tritium and carbon-14 are radioactive. Different isotope proportions can give samples slightly different mean masses.',
        'සමස්ථානිකවල ප්‍රෝටෝන ගණන සමාන නමුත් නියුට්‍රෝන ගණන වෙනස්ය. ප්‍රෝටියම්, ඩියුටීරියම් හා ට්‍රිටියම්වල පිළිවෙළින් නියුට්‍රෝන ශුන්‍යය, එක හා දෙකකි. රසායනික ගුණ සමානය. එක් එක් කාණ්ඩයේ උදාසීන පරමාණුවල ඉලෙක්ට්‍රෝන වින්‍යාසය සමානය. ප්‍රෝටියම් හා ඩියුටීරියම් ස්ථායීය. ට්‍රිටියම් හා කාබන්-14 විකිරණශීලීය. සමස්ථානික අනුපාත වෙනස් වූ විට නියැදිවල මධ්‍යන්‍ය ස්කන්ධ ද වෙනස් විය හැකිය.',
        '¹H ²H ³H • ¹⁶O ¹⁷O ¹⁸O • ¹²C ¹³C ¹⁴C • N = A − Z • ¹⁶O, ¹⁷O, ¹⁸O · Z = 8, N = 8, 9, 10 • ¹²C, ¹³C, ¹⁴C · Z = 6, N = 6, 7, 8',
      ],
      [
        'A mass spectrometer vaporises and ionises a sample, accelerates ions, separates them by mass-to-charge ratio and detects them. At equal charge and speed a lighter ion bends more. An electron beam produces positive ions. Slits select a narrow beam before magnetic deflection. The horizontal axis of the spectrum records mass-to-charge ratio and peak intensity measures relative abundance for comparable ions.',
        'ස්කන්ධ වර්ණාවලිමානයේ නියැදිය වාෂ්ප කර අයනීකරණය කරයි. අයන ත්වරණය කර ස්කන්ධය හා ආරෝපණය අතර අනුපාතය අනුව වෙන් කර හඳුනාගනී. සමාන ආරෝපණ හා වේගයට සැහැල්ලු අයනය වැඩියෙන් නැමේ. ඉලෙක්ට්‍රෝන කදම්බයෙන් ධන අයන හටගනී. චුම්බක ක්ෂේත්‍රයට පෙර සිදුරු මගින් කදම්බය පටු කරයි. වර්ණාවලියේ තිරස් අක්ෂයෙන් ස්කන්ධ හා ආරෝපණ අනුපාතයත් සමාන අයනවල මුදුන් තීව්‍රතාවෙන් සාපේක්ෂ සුලබතාවත් දැක්වේ.',
        'm/z • r = mv/(Bq) • M(g) + e⁻ → M⁺(g) + 2e⁻ • qV = ½mv² • r² = 2mV/(qB²)',
      ],
      [
        'For singly charged hydrogen isotopes, deflection decreases as mass increases. For an average atomic mass, multiply each isotopic mass by its percentage abundance, sum and divide by 100. In the silver example the second abundance is obtained by subtraction. The mean lies between the two isotope masses, slightly closer to 107 because that isotope is more abundant.',
        'ඒක ආරෝපිත හයිඩ්‍රජන් සමස්ථානිකවල ස්කන්ධය වැඩි වෙද්දී අපගමනය අඩුවේ. සාමාන්‍ය ස්කන්ධය සඳහා එක් එක් ස්කන්ධය බහුලතා ප්‍රතිශතයෙන් ගුණ කර ඓක්‍යය 100න් බෙදන්න. රිදී උදාහරණයේ දෙවන සුලබතාව අඩු කිරීමෙන් ලැබේ. මධ්‍යන්‍යය සමස්ථානික ස්කන්ධ දෙක අතරය. 107 සමස්ථානිකය බහුල නිසා අගය ඊට වඩා සමීපය.',
        'C ≈ (12 × 98.9 + 13.003 × 1.1)/100 = 12.011 • Ag ≈ (107 × 52.83 + 109 × 47.17)/100 = 107.94 • m/z · ¹H⁺ = 1, ²H⁺ = 2, ³H⁺ = 3 • 100 − 52.83 = 47.17 • 56.5281 + 51.4153 = 107.9434',
      ],
      [
        "Planck proposed discrete energy packets. The energy of one photon is proportional to frequency. Wave behaviour accounts for diffraction and interference. At fixed frequency a brighter beam carries more photons per second. An individual photon's energy changes only if its frequency changes.",
        'ප්ලාන්ක් අනුව ශක්තිය කුඩා පැකට් ලෙස හුවමාරු වේ. එක් ෆෝටෝනයක ශක්තිය සංඛ්‍යාතයට සමානුපාතිකය. විවර්තනය හා නිරෝධනය තරංග ස්වභාවය පෙන්වයි. නියත සංඛ්‍යාතයක දීප්තිය වැඩි කදම්බයක් තත්පරයකට වැඩි ෆෝටෝන ගණනක් ගෙන යයි. එක් ෆෝටෝනයක ශක්තිය වෙනස් වන්නේ සංඛ්‍යාතය වෙනස් වුවහොත් පමණි.',
        'E = hν • h = 6.626 × 10⁻³⁴ J s • E(total) = Nhν • E(mol) = Nₐhν',
      ],
      [
        'Visible light extends roughly from violet at 400 nm to red at 700 nm. Towards violet the wavelength falls and photon energy increases. A prism separates white light into red, orange, yellow, green, blue, indigo and violet. Infrared lies beyond red and ultraviolet beyond violet.',
        'දෘශ්‍ය ආලෝකය දම් පැහැයේ 400 nm පමණ සිට රතු පැහැයේ 700 nm පමණ දක්වා විහිදේ. දම් දෙසට තරංග ආයාමය අඩුවී ෆෝටෝන ශක්තිය වැඩිවේ. ප්‍රිස්මයකින් සුදු ආලෝකය රතු, තැඹිලි, කහ, කොළ, නිල්, ඉන්ඩිගෝ හා දම් ලෙස වෙන් වේ. රතු පසින් අධෝරක්ත ද දම් පසින් පාරජම්බුල ද පිහිටයි.',
        'c = λν • E = hc/λ • 1 nm = 10⁻⁹ m • 400 nm → 7.50 × 10¹⁴ Hz • 700 nm → 4.28 × 10¹⁴ Hz',
      ],
      [
        'A continuous spectrum contains all wavelengths in a region. Excited atoms give bright emission lines. Cooler atoms absorb the same characteristic wavelengths, producing dark lines. A hot dense source supplies the continuous background. Put a cooler gas between that source and the slit to observe absorption. Compare dark and bright line positions to identify the element.',
        'අඛණ්ඩ වර්ණාවලියක කලාපයේ සියලු තරංග ආයාම ඇත. උත්තේජිත පරමාණු දීප්තිමත් විමෝචන රේඛා දෙයි. සිසිල් පරමාණු ඒ ආයාම අවශෝෂණය කර අඳුරු රේඛා දෙයි. උණුසුම් ඝනත්වය වැඩි ප්‍රභවයකින් සන්තතික පසුබිම ලැබේ. අවශෝෂණය දැකීමට ප්‍රභවය හා සිදුර අතර සිසිල් වායුවක් තබයි. මූලද්‍රව්‍යය හඳුනාගැනීමට අඳුරු හා දීප්තිමත් රේඛාවල පිහිටීම් සසඳයි.',
        '',
      ],
      [
        'Amplitude is maximum displacement, period the time per cycle, frequency cycles per second and wavelength the spacing of successive crests. All electromagnetic waves share the same vacuum speed. Wavelength may also be measured between neighbouring troughs. Doubling frequency halves the wavelength in vacuum while the period also halves.',
        'විස්තාරය උපරිම විස්ථාපනයයි. ආවර්ත කාලය එක් චක්‍රයකට ගතවන කාලයයි. සංඛ්‍යාතය තත්පරයක චක්‍ර ගණනයි. අනුයාත ශීර්ෂ අතර දුර තරංග ආයාමයයි. යාබද නිම්න දෙක අතර දුරින් ද තරංග ආයාමය මැනිය හැකිය. රික්තයේ සංඛ්‍යාතය දෙගුණ කළ විට තරංග ආයාමය හා ආවර්ත කාලය අඩක් වේ.',
        'ν = 1/T • c = 2.998 × 10⁸ m s⁻¹ • λ = cT • 1 Hz = 1 s⁻¹ • 1 Å = 10⁻¹⁰ m • 1 μm = 10⁻⁶ m',
      ],
      [
        'Order the spectrum from longest wavelength to shortest. Radio waves carry signals, microwaves heat polar materials, infrared reveals thermal emission and X-rays can reveal internal structure. Visible light enables sight. Ultraviolet can excite fluorescence. Gamma radiation is used for sterilisation. Boundaries between adjacent regions are approximate and frequency increases towards the gamma end.',
        'දිගම තරංගයේ සිට කෙටිම තරංගයට අනුපිළිවෙළ සලකන්න. රේඩියෝ තරංග සංඥා ගෙනයයි. ක්ෂුද්‍ර තරංග ධ්‍රැවීය ද්‍රව්‍ය රත් කරයි. අධෝරක්ත කිරණ තාප විමෝචනය පෙන්වයි. දෘශ්‍ය ආලෝකයෙන් පෙනීම ලැබේ. පාරජම්බුලෙන් ප්‍රතිදීප්තිය ඇති කළ හැකිය. ගැමා විකිරණයෙන් උපකරණ ජීවාණුහරණය කරයි. යාබද කලාප අතර සීමා ආසන්නය. ගැමා අන්තය දෙසට සංඛ්‍යාතය වැඩි වේ.',
        'Radio → microwave → IR → visible → UV → X → γ',
      ],
      [
        'Bohr allowed stationary states with definite energies. Absorption raises an electron and emission lowers it. A slit and prism separate the wavelengths emitted by excited hydrogen. In a stationary state no energy is radiated. The atom absorbs a photon only when its energy matches an available gap. Returning between the same states produces a photon of that same frequency.',
        'බෝර් ආකෘතියේ නිශ්චිත ශක්ති සහිත ස්ථාවර මට්ටම් ඇත. අවශෝෂණයෙන් ඉලෙක්ට්‍රෝනය ඉහළටත් විමෝචනයෙන් පහළටත් යයි. සිදුර හා ප්‍රිස්මය හයිඩ්‍රජන් විමෝචන වෙන් කරයි. නිශ්චල ශක්ති තත්ත්වයකදී ශක්තිය විකිරණය නොවේ. පවතින ශක්ති පරතරයකට හරියටම ගැළපෙන ෆෝටෝනයක් පරමාණුව අවශෝෂණය කරයි. එම තත්ත්ව දෙක අතර ආපසු යන විට එම සංඛ්‍යාතයේම ෆෝටෝනයක් නිකුත් වේ.',
        'E₂ − E₁ = hν • ΔE(atom) = +hν or −hν',
      ],
      [
        'A hydrogen discharge produces isolated coloured lines. Each represents an allowed pair of energy levels. Closely spaced high levels give converging lines near a series limit. The lowest level is the ground state. Raising one mole of hydrogen atoms from level one to two requires 984 kJ. A return to level one can occur directly or in stages from higher levels.',
        'හයිඩ්‍රජන් විසර්ජනයේ එක් එක් වර්ණ රේඛාව ශක්ති මට්ටම් දෙකක් අතර සංක්‍රමණයකි. ඉහළ මට්ටම් ළංවන විට ශ්‍රේණි සීමාව අසල රේඛා අභිසරණය වේ. අඩුම ශක්ති මට්ටම භූමි අවස්ථාවයි. හයිඩ්‍රජන් පරමාණු මවුලයක් පළමු මට්ටමින් දෙවන මට්ටමට ගෙන යාමට 984 kJ අවශ්‍යය. ඉහළ මට්ටම්වල සිට පළමු මට්ටමට කෙළින්ම හෝ පියවරෙන් පියවර පැමිණිය හැකිය.',
        'Eₙ = −1312/n² kJ mol⁻¹ • E₁ = −1312 • E₂ = −328 • E₃ ≈ −145.8 • E₄ = −82.0 kJ mol⁻¹',
      ],
      [
        'Group hydrogen lines by their final level. Free electrons at rest define zero energy. Removing the electron from the ground state takes 1312 kJ per mole. For emission take the lower level as n₁. The first line starts one level above it. The limiting line corresponds to an initial level at infinity. The Balmer limit thus corresponds to 328 kJ per mole.',
        'හයිඩ්‍රජන් රේඛා අවසන් මට්ටම අනුව වර්ග කරයි. නිදහස් නිශ්චල ඉලෙක්ට්‍රෝනයේ ශක්තිය ශුන්‍යයයි. මූලික අවස්ථාවෙන් ඉවත් කිරීමට මවුලයකට 1312 kJ අවශ්‍යය. විමෝචනය සඳහා පහළ මට්ටම n₁ ලෙස ගන්න. පළමු රේඛාව එයට එක් මට්ටමක් උඩින් ඇරඹේ. සීමා රේඛාවට මුල් මට්ටම අනන්තයයි. ඒ අනුව බාමර් සීමාව මවුලයකට 328 kJ වේ.',
        '1 Lyman • 2 Balmer • 3 Paschen • 4 Brackett • 5 Pfund • ΔE = 1312(1/n₁² − 1/n₂²) kJ mol⁻¹ • n₂ > n₁ • n₂ → ∞',
      ],
      [
        'Lyman lines are ultraviolet, the first Balmer lines visible and Paschen lines infrared. Identify Balmer lines by the initial level, with all transitions ending at level two. From red through blue-green to violet the photon energy increases. Brackett and Pfund series are also in the infrared.',
        'ලයිමන් පාරජම්බුලය. බාමර් මුල් රේඛා දෘශ්‍යය. පාෂන් අධෝරක්තය. බාමර් ශ්‍රේණියේ අවසාන මට්ටම දෙක වන අතර මුල් මට්ටමෙන් රේඛාව හඳුනාගනී. රතු සිට නිල් කොළ හරහා දම් දෙසට ෆෝටෝන ශක්තිය වැඩි වේ. බ්‍රැකට් හා ෆුන්ඩ් ශ්‍රේණි ද අධෝරක්ත කලාපයේය.',
        'Hα 3→2 • Hβ 4→2 • Hγ 5→2 • Hδ 6→2 • Hα · 656.3 nm • Hβ · 486.1 nm • Hγ · 434.0 nm • Hδ · 410.2 nm',
      ],
      [
        "Divide each energy gap by Planck's constant to get frequency. For a fixed final level successive frequencies increase by smaller increments because adjacent upper levels get closer. Subtract adjacent photon energies. The repeated lower-level energy cancels. Use energies per atom here, dividing molar energies in joules by the Avogadro constant first.",
        'ශක්ති පරතරය ප්ලාන්ක් නියතයෙන් බෙදා සංඛ්‍යාතය ගන්න. අවසන් මට්ටම එකම විට ඉහළ මට්ටම් ළංවන නිසා අනුයාත සංඛ්‍යාත වැඩිවන්නේ කුඩා වන පියවරවලිනි. යාබද ෆෝටෝන ශක්ති අඩු කළ විට පොදු පහළ මට්ටමේ ශක්තිය කැපේ. මෙහිදී එක් පරමාණුවක ශක්තිය අවශ්‍ය නිසා මවුලික ශක්තිය ජූල්වලින් ගෙන ඇවගාඩ්‍රෝ නියතයෙන් බෙදන්න.',
        'νₙ = (Eₙ − E₂)/h • E₄ − E₃ > E₅ − E₄ > E₆ − E₅ • h(νβ − να) = (E₄ − E₂) − (E₃ − E₂) = E₄ − E₃ • h(νγ − νβ) = E₅ − E₄ • h(νδ − νγ) = E₆ − E₅',
      ],
      [
        "Bohr's model has limits for many-electron atoms. De Broglie assigns a wavelength to moving matter. Heisenberg limits simultaneous precision of position and momentum. An orbital describes probability rather than a fixed trajectory. The wavelength is appreciable for electrons but minute for everyday masses. A dense region of an electron cloud indicates high probability density. An s orbital is spherical and a p orbital has two lobes separated by a nodal plane.",
        'බහු ඉලෙක්ට්‍රෝන පරමාණු සඳහා බෝර් ආකෘතිය සීමිතය. ද බ්‍රොයි අනුව චලිත අංශු තරංග ගුණ දක්වයි. පිහිටීම හා ගම්‍යතාව එකවර මැනීමේ නිරවද්‍යතාව සීමිතය. කාක්ෂිකයකින් සම්භාවිතාව විස්තර වේ. ඉලෙක්ට්‍රෝන සඳහා තරංග ආයාමය සැලකිය යුතු වුවත් දෛනික වස්තු සඳහා ඉතා කුඩාය. ඉලෙක්ට්‍රෝන වලාකුළේ ඝන පෙදෙස් වැඩි සම්භාවිතා ඝනත්වයක් දක්වයි. s කාක්ෂිකය ගෝලාකාරය. p කාක්ෂිකයේ නෝඩීය තලයකින් වෙන් වූ ඛණ්ඩ දෙකකි.',
        'λ = h/mv • Δx Δp ≥ ℏ/2 • p = mv • λ = h/p • Δx Δp ≥ h/(4π)',
      ],
    ],
  },
  {
    title: ['Periodic table', 'ආවර්තිතා වගුව'],
    unit: 1,
    pages: [
      [
        'Classify elements by similar properties. Early divisions into metals and nonmetals were useful but insufficient. Periodicity means properties recur in a regular sequence. Lavoisier grouped simple substances by shared properties. Metals usually conduct heat and electricity and are malleable. Borderline elements and exceptions make a two-way division inadequate.',
        'සමාන ගුණ අනුව මූලද්‍රව්‍ය වර්ග කරයි. ලෝහ හා අලෝහ ලෙස වෙන් කිරීම පමණක් ප්‍රමාණවත් නොවේ. ගුණ රටාවකට නැවත ඇතිවීම ආවර්තිතාවයි. ලැවොසියර් පොදු ගුණ අනුව සරල ද්‍රව්‍ය වර්ග කළේය. ලෝහ සාමාන්‍යයෙන් තාපය හා විදුලිය සන්නයනය කරන අතර තැළිය හැකිය. අර්ධ ලෝහ හා ව්‍යතිරේක නිසා දෙකට බෙදීම පමණක් ප්‍රමාණවත් නැත.',
        'Cu, Ag, Au • F, Cl, Br, I • Li, Na, K',
      ],
      [
        "Döbereiner's triads have a middle mass near the average of the others. De Chancourtois placed elements on a cylinder so related elements aligned vertically. The relation is approximate, and many elements cannot be placed in triads. In the telluric screw one turn of the spiral represented 16 atomic mass units.",
        'ඩෝබරයිනර් ත්‍රිකවල මැද ස්කන්ධය අන්ත දෙකේ සාමාන්‍යයට ආසන්නය. ද ෂැන්කූර්ටුවා සිලින්ඩරයක සමාන ගුණ සිරස්ව පෙළගැස්වීය. සම්බන්ධය ආසන්න එකකි. බොහෝ මූලද්‍රව්‍ය ත්‍රිකවලට ගොනු කළ නොහැකිය. සර්පිලාකාර සැකැස්මේ එක් වටයක් පරමාණුක ස්කන්ධ ඒකක 16ක් නිරූපණය කළේය.',
        'Li Na K • Ca Sr Ba • Cl Br I • (7 + 39)/2 = 23 • (40 + 137.5)/2 = 88.75 ≈ 87.6 • (35.5 + 126.9)/2 = 81.2 ≈ 79.9',
      ],
      [
        'Newlands arranged elements by increasing mass. His law of octaves linked each eighth element to the first, working best for lighter elements. No gaps were reserved for unknown elements. Beyond calcium some dissimilar elements shared a column and some places had to hold two elements.',
        'නිව්ලන්ඩ්ස් ස්කන්ධය වැඩිවන ලෙස පෙළගැස්වීය. අෂ්ටක නියමයට අනුව අටවැනි මූලද්‍රව්‍යය පළමුවැන්නට සමානය. සැහැල්ලු මූලද්‍රව්‍ය සඳහා වඩාත් ගැළපේ. සොයා නොගත් මූලද්‍රව්‍යවලට හිස්තැන් වෙන් නොකළේය. කැල්සියම් පසු අසමාන මූලද්‍රව්‍ය එකම තීරුවටත් ඇතැම් තැන්වල මූලද්‍රව්‍ය දෙකක් එකම ස්ථානයටත් යෙදීමට සිදු විය.',
        'Li Be B C N O F → Na • Be → Mg • B → Al • C → Si • N → P • O → S • F → Cl',
      ],
      [
        "Lothar Meyer's graph of atomic volume against mass shows repeating peaks at alkali metals. Elements on corresponding parts of successive curves have similar properties. Find molar volume in cubic centimetres per mole by dividing molar mass in grams per mole by density in grams per cubic centimetre. Distances between successive peaks increase as the periods lengthen.",
        'ලෝතර් මේයර්ගේ පරමාණුක පරිමා ප්‍රස්තාරයේ ශිඛර ක්ෂාර ලෝහවලට අයත්ය. අනුයාත වක්‍රවල අනුරූප ස්ථානවල ගුණ සමානය. මවුලික ස්කන්ධය මවුලයකට ග්‍රෑම්වලින් ගෙන ඝන සෙන්ටිමීටරයකට ග්‍රෑම්වලින් දුන් ඝනත්වයෙන් බෙදූ විට මවුලික පරිමාව ලැබේ. ආවර්ත දිගු වන විට මුදුන් අතර පරතරය වැඩි වේ.',
        'Vₘ = M/ρ • Li → Na → K → Rb → Cs',
      ],
      [
        'Mendeleev used chemical similarities to leave gaps. Predicted masses, densities and oxide formulae could be compared with later discoveries such as germanium. The missing element below silicon was expected to be tetravalent. The oxide and chloride of germanium have the predicted ratios of one atom to two oxygen atoms and one atom to four chlorine atoms.',
        'මෙන්ඩලීෆ් සමාන ගුණ අනුව හිස්තැන් තැබීය. පුරෝකථනය කළ ස්කන්ධ, ඝනත්ව හා ඔක්සයිඩ පසුව සොයාගත් ජර්මේනියම් වැනි මූලද්‍රව්‍ය සමඟ සැසඳිණි. සිලිකන් යට හිස් තැනට සංයුජතාව හතරක් ඇති මූලද්‍රව්‍යයක් අපේක්ෂා කෙරිණි. ජර්මේනියම් ඔක්සයිඩයේ ඔක්සිජන් පරමාණු දෙකක් හා ක්ලෝරයිඩයේ ක්ලෝරීන් පරමාණු හතරක් එක් ජර්මේනියම් පරමාණුවකට බැඳේ.',
        'Eka-Al → Ga • Eka-Si → Ge • GeO₂ • GeCl₄ • Eka-B → Sc • Eka-Si · 72, 5.5 g cm⁻³ • Ge · 72.6, ≈ 5.3 g cm⁻³',
      ],
      [
        'Read the short table by groups and periods. Maximum oxide and volatile hydride formulae reveal valency. Strict mass order would separate some chemically similar elements. The volatile hydrides of groups IV to VII contain progressively fewer hydrogen atoms. Hydrogen itself resembles both alkali metals and halogens in some respects. Isotopes made placement by mass ambiguous.',
        'කෙටි වගුවේ කාණ්ඩ හා ආවර්ත හඳුනාගන්න. ඉහළම ඔක්සයිඩ හා වාෂ්පශීලී හයිඩ්‍රයිඩ සූත්‍ර සංයුජතාව පෙන්වයි. ස්කන්ධ අනුපිළිවෙළට ව්‍යතිරේක ඇත. IV සිට VII දක්වා කාණ්ඩවල වාෂ්පශීලී හයිඩ්‍රයිඩවල හයිඩ්‍රජන් ගණන අඩු වේ. හයිඩ්‍රජන්වලට ක්ෂාර ලෝහ හා හැලජන දෙවර්ගයටම සමාන ගුණ ඇත. සමස්ථානික නිසා ස්කන්ධය අනුව ස්ථානය නියම කිරීම අපහසු විය.',
        'R₂O • RO • R₂O₃ • RO₂ • R₂O₅ • RO₃ • R₂O₇ • RH₄ → RH₃ → H₂R → HR • CH₄ → NH₃ → H₂O → HF',
      ],
      [
        "Atomic number resolves the mass-order anomalies. In the long table the ten elements from scandium through zinc lie between calcium and gallium. Moseley's work supplied the basis for modern periodic law. Properties are periodic functions of atomic number. Isotopes share a single position. The seven horizontal periods have different lengths.",
        'පරමාණුක ක්‍රමාංකය යොදා ස්කන්ධ අනුපිළිවෙළේ ගැටලු විසඳේ. දිගු වගුවේ කැල්සියම් හා ගැලියම් අතර ස්කැන්ඩියම් සිට සින්ක් දක්වා දහයකි. මෝස්ලිගේ කාර්යය නූතන ආවර්තිතා නියමයට පදනම් විය. ගුණ පරමාණුක ක්‍රමාංකයේ ආවර්තීය ශ්‍රිත වේ. සියලු සමස්ථානික එකම තැනට අයත්ය. තිරස් ආවර්ත හතේ දිග වෙනස් වේ.',
        'Ar/K • Co/Ni • Te/I • Ca → Sc Ti V Cr Mn Fe Co Ni Cu Zn → Ga • Ar 18 < K 19 • Co 27 < Ni 28 • Te 52 < I 53 • 2, 8, 8, 18, 18, 32, 32',
      ],
      [
        'Use the diagonal filling order. Lower n + l fills first, with smaller n winning a tie. Check chromium and copper separately. In the usual order 4s precedes 3d and 3d precedes 4p. In forming the first-row transition-metal cations remove 4s electrons before 3d.',
        'විකර්ණ රීතියෙන් අඩු n + l පළමුව පිරේ. සමාන නම් අඩු n ප්‍රථමය. ක්‍රෝමියම් හා තඹ ව්‍යතිරේක සලකන්න. සාමාන්‍ය අනුපිළිවෙළේ 4s පසු 3d ද ඉන්පසු 4p ද පිරේ. පළමු ආන්තරික ශ්‍රේණියේ ධන අයන සෑදීමේදී 3d ට පෙර 4s ඉලෙක්ට්‍රෝන ඉවත් කරන්න.',
        '1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p • 4s · n + ℓ = 4 • 3d · n + ℓ = 5 • 4p · n + ℓ = 5 • Cr [Ar]3d⁵4s¹ • Cu [Ar]3d¹⁰4s¹',
      ],
      [
        "The subshell receiving the differentiating electron defines a block. Its capacity explains the width of the block. Helium has a filled s shell but belongs with the noble gases. The left two columns contain the s block except for helium's special position. The six columns on the right hold the p block below helium's row. The central ten are d and the two detached rows show f filling.",
        'අවසන් ඉලෙක්ට්‍රෝනය ඇතුළු වන උපකවචය ගොනුව දක්වයි. එහි ධාරිතාව ගොනුවේ පළල තීරණය කරයි. හීලියම් නිෂ්ක්‍රිය වායුවකි. හීලියම්හි විශේෂ පිහිටීම හැර වම් තීරු දෙක s ගොනුවයි. පළමු ආවර්තයට පහළින් දකුණු තීරු හය p ගොනුවයි. මැද තීරු දහය d ගොනුව වන අතර වෙන් කළ පේළි දෙකෙන් f පිරීම දැක්වේ.',
        's² • p⁶ • d¹⁰ • f¹⁴ • ns¹–² • ns²np¹–⁶ • (n−1)d¹–¹⁰ • (n−2)f¹–¹⁴',
      ],
      [
        'First ionisation energy generally rises across periods two and three. Starting a p subshell and pairing p electrons cause the two dips. The 2p electron in boron is higher in energy and less penetrating than the 2s electron in beryllium. Oxygen has one pair in 2p, whereas nitrogen has three singly occupied p orbitals.',
        'දෙවන හා තෙවන ආවර්ත හරහා පළමු අයනීකරණ ශක්තිය සාමාන්‍යයෙන් වැඩිවේ. p උපකවචය ඇරඹීම හා යුගලනය නිසා පහළ යෑම් දෙකක් ඇත. බෝරෝන්හි 2p ඉලෙක්ට්‍රෝනය බෙරිලියම්හි 2s ඉලෙක්ට්‍රෝනයට වඩා වැඩි ශක්තියක හා අඩු විනිවිදීමක පවතී. ඔක්සිජන්හි 2p යුගලයක් ඇත. නයිට්‍රජන්හි p කාක්ෂික තුනම තනිව පිරී ඇත.',
        'Be > B • N > O • Mg > Al • P > S • Li → Ne · 520, 900, 801, 1086, 1402, 1314, 1681, 2081 kJ mol⁻¹ • Na → Ar · 496, 738, 578, 787, 1012, 1000, 1251, 1521 kJ mol⁻¹',
      ],
      [
        'An atom has no sharp outer boundary. Half the internuclear distance in a homonuclear single bond defines the covalent radius. The electron density fades gradually with distance. The measured radius depends on the kind of contact. Use the same definition when comparing atoms.',
        'පරමාණුවට පැහැදිලි පිටත මායිමක් නැත. සමාන පරමාණු දෙකක තනි බන්ධනයේ අන්තර් න්‍යෂ්ටික දුරෙන් අඩක් සහසංයුජ අරයයි. දුර සමග ඉලෙක්ට්‍රෝන ඝනත්වය ක්‍රමයෙන් අඩු වේ. මැනෙන අරය සම්බන්ධතාවේ වර්ගය මත රඳා පවතී. පරමාණු සසඳන විට එකම අර්ථ දැක්වීම යොදාගන්න.',
        'r(Br) = d(Br–Br)/2 • d(Br–Br) ≈ 228 pm • r(Br) ≈ 114 pm • 1 pm = 10⁻¹² m',
      ],
      [
        'At bond length attractive and repulsive forces balance. Cations shrink, anions expand. Metallic radii use adjacent metal centres and van der Waals radii use nonbonded contacts. In this series each ion has ten electrons. More protons pull the same number of electrons inwards. Nonbonded atoms can seldom approach as closely as covalently bonded ones.',
        'බන්ධන දිගෙහි ආකර්ෂණ හා විකර්ෂණ තුලනය වේ. කැටායන කුඩා වේ. ඇනායන විශාල වේ. ලෝහමය අරයට යාබද න්‍යෂ්ටි ද වැන්ඩවාල්ස් අරයට නොබැඳි ස්පර්ශ ද ගනී. මෙම අයන සියල්ලටම ඉලෙක්ට්‍රෝන දහයකි. ප්‍රෝටෝන ගණන වැඩි වන විට එම ඉලෙක්ට්‍රෝන වඩාත් ඇතුළට ඇදේ. බන්ධන රහිත පරමාණු සාමාන්‍යයෙන් සහසංයුජව බැඳුණු ඒවා තරම් ළං නොවේ.',
        'Na⁺ < Na • Cl⁻ > Cl • d(M⁺X⁻) ≈ r(M⁺) + r(X⁻) • O²⁻ > F⁻ > Na⁺ > Mg²⁺ > Al³⁺',
      ],
      [
        'Atomic radius falls across a period with effective nuclear charge and rises down a group with added shells. First ionisation removes an electron from an isolated gaseous atom. A sudden increase after two removals indicates two outer electrons. For magnesium the third removal breaks into the filled neon core. Increasing distance and shielding down a group usually lower the first ionisation energy.',
        'ඵලදායී න්‍යෂ්ටික ආරෝපණය වැඩිවීමෙන් ආවර්තය හරහා අරය අඩුවේ. කවච වැඩිවීමෙන් කාණ්ඩයේ පහළට අරය වැඩිවේ. පළමු අයනීකරණය හුදකලා වායු පරමාණුවෙන් සිදුවේ. ඉවත් කිරීම් දෙකකට පසු හදිසි වැඩිවීම බාහිර ඉලෙක්ට්‍රෝන දෙකක් පෙන්වයි. මැග්නීසියම්හි තෙවැන්න පිරුණු නියෝන් හරයෙන් ඉවත් කළ යුතුය. කාණ්ඩයේ පහළට දුර හා ආවරණය වැඩි වීමෙන් සාමාන්‍යයෙන් පළමු අයනීකරණ ශක්තිය අඩු වේ.',
        'X(g) → X⁺(g) + e⁻ • X⁺(g) → X²⁺(g) + e⁻ • I₁ < I₂ < I₃ • Mg · 738, 1451, 7733 kJ mol⁻¹',
      ],
      [
        'Electronegativity measures attraction for shared electrons. Fluorine has the highest value. Electron gain enthalpy instead measures the enthalpy change for a free gaseous species accepting an electron. Use the rounded Pauling values to predict bond polarity. In HCl the chlorine end is partially negative and the hydrogen end partially positive.',
        'විද්‍යුත් ඍණතාව හවුල් ඉලෙක්ට්‍රෝන ආකර්ෂණය මනී. වැඩිම අගය ෆ්ලුවොරීන් සතුය. ඉලෙක්ට්‍රෝන ලබාගැනීමේ එන්තැල්පිය නිදහස් වායු අංශුවකට අදාළය. බන්ධන ධ්‍රැවීයතාව තීරණයට ආසන්න පෝලින් අගයන් යොදාගන්න. HCl හි ක්ලෝරීන් කෙළවර අර්ධ ඍණ හා හයිඩ්‍රජන් කෙළවර අර්ධ ධන වේ.',
        'X(g) + e⁻ → X⁻(g) • H 2.1 • Li 1.0 · Be 1.5 · B 2.0 · C 2.5 · N 3.0 · O 3.5 · F 4.0 • Na 0.9 · Mg 1.2 · Al 1.5 · Si 1.8 · P 2.1 · S 2.5 · Cl 3.0',
      ],
      [
        'Chlorine releases more energy than fluorine on gaining an electron because the compact 2p subshell increases repulsion. Adding a second electron to an anion requires energy. A more negative value means more heat released. Filled s subshells and half-filled p subshells resist electron addition. Attraction of an incoming electron generally weakens as the shell becomes larger.',
        'කුඩා 2p උපකවචයේ විකර්ෂණය නිසා ෆ්ලුවොරීන්ට වඩා ක්ලෝරීන් ඉලෙක්ට්‍රෝනයක් ගන්නා විට ශක්තිය මුදාහරියි. ඍණ අයනයකට තවත් ඉලෙක්ට්‍රෝනයක් දීමට ශක්තිය අවශ්‍යය. වඩාත් ඍණ අගයකින් වැඩි තාප මුදාහැරීමක් දැක්වේ. පිරුණු s සහ අඩක් පිරුණු p උපශක්ති මට්ටම්වලට ඉලෙක්ට්‍රෝන එකතු කිරීම අපහසුය. කවචය විශාල වන විට එන ඉලෙක්ට්‍රෝනයට ඇති ආකර්ෂණය සාමාන්‍යයෙන් අඩු වේ.',
        'Cl ≈ −349 • F ≈ −328 kJ mol⁻¹ • O(g) + e⁻ → O⁻(g) · −142 kJ mol⁻¹ • O⁻(g) + e⁻ → O²⁻(g) · ≈ +700 kJ mol⁻¹ • Cl, F, Br, I · ≈ −349, −328, −325, −295 kJ mol⁻¹',
      ],
      [
        "Period two exercise. Match valence shells with groups, then use the sharp increase in size after neon to locate sodium on a radius plot. The letters in this exercise are labels. The linear difluoride and square planar tetrafluoride identify xenon. Subtract the mass of two fluorines from 170 to estimate the central atom's relative mass.",
        'දෙවන ආවර්තයේ සංයුජතා කවච කාණ්ඩවලට ගළපන්න. නියෝන් පසු අරයේ විශාල වැඩිවීමෙන් සෝඩියම් සොයන්න. මෙහි අකුරු සංකේත නාමයි. රේඛීය ඩයිෆ්ලුවොරයිඩය හා සමතල චතුරස්‍ර ටෙට්‍රාෆ්ලුවොරයිඩය අනුව මධ්‍ය පරමාණුව සෙනොන්ය. 170න් ෆ්ලුවොරීන් දෙකක ස්කන්ධය අඩු කර එහි සාපේක්ෂ ස්කන්ධය ඇස්තමේන්තු කරන්න.',
        'Li Be B C N O F Ne • Na > Mg • L = N · M = O · N = F · O = Ne · P = Na · Q = Mg • YN₂ = XeF₂ • YN₄ = XeF₄ • 170 − 2 × 19 = 132',
      ],
      [
        'Read successive first ionisation energies. A noble gas peak precedes an alkali minimum. The next smaller dip marks the first p electron. On the preceding radius plot M and Q form magnesium oxide in a one-to-one ratio. On the new energy plot the sharp drops from A to B and I to J mark the opening of new shells.',
        'අයනීකරණ ශක්ති ප්‍රස්තාරයේ නිෂ්ක්‍රිය වායු ශිඛරයට පසු ක්ෂාර ලෝහ අවමය වේ. ඊළඟ සුළු පහළ යෑම පළමු p ඉලෙක්ට්‍රෝනයයි. පෙර අරය ප්‍රස්තාරයේ M හා Q එකට එක අනුපාතයෙන් මැග්නීසියම් ඔක්සයිඩ් සාදයි. නව ශක්ති ප්‍රස්තාරයේ A සිට B හා I සිට J දක්වා තියුණු පහළ යාම් නව කවච ඇරඹීම දක්වයි.',
        'A–L → He Li Be B C N O F Ne Na Mg Al • Mg → Mg²⁺ + 2e⁻ • O + 2e⁻ → O²⁻ • Mg²⁺ + O²⁻ → MgO',
      ],
      [
        'Use electron configurations to assign blocks and explain the paired-electron dip. Two electrons in one p orbital repel, making removal easier than from the half-filled subshell. On the A–L plot H is the halogen. A and I are noble gases. The drops after C and K occur where the first p electron appears. The last four-point plot can represent phosphorus, sulfur, chlorine and argon.',
        'ඉලෙක්ට්‍රෝන වින්‍යාසයෙන් ගොනු වෙන්කරන්න. එකම p කාක්ෂිකයේ යුගලයේ විකර්ෂණය නිසා අර්ධ පූර්ණ අවස්ථාවට වඩා ඉවත් කිරීම පහසුය. A–L ප්‍රස්තාරයේ H හැලජනයයි. A හා I උච්ච වායුය. C හා K පසු පහළ යන්නේ පළමු p ඉලෙක්ට්‍රෝනය එක් වන තැන්වලදීය. අවසාන ලක්ෂ්‍ය හතර පොස්පරස්, සල්ෆර්, ක්ලෝරීන් හා ආගන් සඳහා ගැළපේ.',
        'N 2p³ → O 2p⁴ • P 3p³ → S 3p⁴ • H = F · 2s²2p⁵ • A = He · I = Ne • C → D · Be → B • K → L · Mg → Al • F → G · N → O',
      ],
    ],
  },
  {
    title: ['Redox reactions', 'ඔක්සිකරණ ඔක්සිහරණ ප්‍රතික්‍රියා'],
    unit: 3,
    pages: [
      [
        'Oxidation loses electrons and raises oxidation number. Reduction gains them and lowers it. Both occur together. The oxidant is reduced and the reductant oxidised. Match electrons before combining. Two iron(II) ions each donate one electron to one chlorine molecule. Chlorine is the oxidising agent, iron(II) the reducing agent.',
        'ඔක්සිකරණයේ ඉලෙක්ට්‍රෝන පිටවී ඔක්සිකරණ අංකය ඉහළ යයි. ඔක්සිහරණයේ ප්‍රතිවිරුද්ධය සිදුවේ. ඔක්සිකාරකය ඔක්සිහරණය වේ. අර්ධ ප්‍රතික්‍රියා එකතු කිරීමට පෙර ඉලෙක්ට්‍රෝන සම කරන්න. යකඩ(II) අයන දෙකක් එක් ඉලෙක්ට්‍රෝනය බැගින් එක් ක්ලෝරීන් අණුවකට දෙයි. ක්ලෝරීන් ඔක්සිකාරකය වන අතර යකඩ(II) ඔක්සිහාරකය වේ.',
        'Fe²⁺ → Fe³⁺ + e⁻ • Cl₂ + 2e⁻ → 2Cl⁻ • 2Fe²⁺ + Cl₂ → 2Fe³⁺ + 2Cl⁻',
      ],
      [
        'Oxidation numbers sum to the total charge. Transition metals show variable states because d and outer s electrons have comparable energies. Track manganese through its oxides and ions. An uncombined element is zero. A monatomic ion takes its charge. Check for peroxides, metal hydrides and fluorine compounds before assigning the usual oxygen and hydrogen values.',
        'ඔක්සිකරණ අංක එකතුව මුළු ආරෝපණයයි. d හා පිටත s ශක්ති ආසන්න නිසා ආන්තරික ලෝහ විවිධ ඔක්සිකරණ අවස්ථා දක්වයි. නිදහස් මූලද්‍රව්‍යයක අගය ශූන්‍යය. ඒකපරමාණුක අයනයක එය ආරෝපණයයි. ඔක්සිජන් හා හයිඩ්‍රජන්ට සුපුරුදු අගයන් දීමට පෙර පෙරොක්සයිඩ, ලෝහ හයිඩ්‍රයිඩ හා ෆ්ලුවොරීන් සංයෝග හඳුනාගන්න.',
        'Mn²⁺ +2 • Mn₂O₃ +3 • MnO₂ +4 • MnO₄²⁻ +6 • MnO₄⁻ +7 • Cr₂O₇²⁻ +6 • MnO₄⁻ · x + 4(−2) = −1 • Cr₂O₇²⁻ · 2x + 7(−2) = −2 • H₂O₂ · O = −1 • NaH · H = −1 • OF₂ · O = +2',
      ],
      [
        'Half-equations in acid. Balance oxygen with water, hydrogen with protons and charge with electrons. Iodide, tin(II), iron(II) and oxalate donate electrons.',
        'ආම්ලික මාධ්‍යයේ ජලයෙන් ඔක්සිජන් ද ප්‍රෝටෝනවලින් හයිඩ්‍රජන් ද ඉලෙක්ට්‍රෝනවලින් ආරෝපණය ද තුලනය කරන්න. අයඩයිඩ් හා ඔක්සලේට් ඉලෙක්ට්‍රෝන දෙයි.',
        'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O • Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O • 2I⁻ → I₂ + 2e⁻ • Sn²⁺ → Sn⁴⁺ + 2e⁻ • C₂O₄²⁻ → 2CO₂ + 2e⁻ • SO₃²⁻ + H₂O → SO₄²⁻ + 2H⁺ + 2e⁻ • MnO₄⁻ + 8H⁺ + 5Fe²⁺ → Mn²⁺ + 4H₂O + 5Fe³⁺ • Cr₂O₇²⁻ + 14H⁺ + 6I⁻ → 2Cr³⁺ + 3I₂ + 7H₂O • 2MnO₄⁻ + 16H⁺ + 5C₂O₄²⁻ → 2Mn²⁺ + 8H₂O + 10CO₂',
      ],
      [
        'For basic solution add hydroxide to both sides until no protons remain. Cancel common water. Check charge again, particularly in conversions of nitrate, chromate and peroxide. For nitrate add nine hydroxides to each side of the acidic equation. Of the nine waters on the left, three cancel. Six remain on the left and nine hydroxides on the right.',
        'භාස්මික මාධ්‍යයේ ප්‍රෝටෝන ඉවත් වනතුරු දෙපසට හයිඩ්‍රොක්සයිඩ් දමා ජලය කපා හරින්න. යළි ආරෝපණය පරීක්ෂා කරන්න. නයිට්‍රේට් සඳහා ආම්ලික සමීකරණයේ දෙපසටම හයිඩ්‍රොක්සයිඩ අයන නවය බැගින් එක් කරන්න. වමට ලැබෙන ජලය නවයෙන් තුනක් කැපේ. වමේ ජල අණු හයක් හා දකුණේ හයිඩ්‍රොක්සයිඩ අයන නවයක් ඉතිරි වේ.',
        'NO₃⁻ + 6H₂O + 8e⁻ → NH₃ + 9OH⁻ • Cr³⁺ + 8OH⁻ → CrO₄²⁻ + 4H₂O + 3e⁻ • 4OH⁻ → O₂ + 2H₂O + 4e⁻ • H₂O₂ + 2OH⁻ → O₂ + 2H₂O + 2e⁻ • MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻ • NO₃⁻ + 9H⁺ + 8e⁻ → NH₃ + 3H₂O • 9H⁺ + 9OH⁻ → 9H₂O',
      ],
      [
        'Find individual oxidation numbers from bonds, distinguishing inequivalent atoms. In acid Mn(II) loses five electrons and Pb(IV) gains two. The common electron count is ten. Multiply the manganese half by two and the lead half by five. Cancel ten electrons, sixteen protons and eight waters. The remaining charge is +8 on both sides.',
        'අසමාන පරමාණුවල ඔක්සිකරණ අංක බන්ධන අනුව වෙන වෙනම සොයන්න. Mn(II) ඉලෙක්ට්‍රෝන පහක් දෙයි. Pb(IV) දෙකක් ගනී. දෙකම දහයට සම කරන්න. මැංගනීස් අර්ධය දෙකෙන්ද ඊයම් අර්ධය පහෙන්ද ගුණ කරන්න. ඉලෙක්ට්‍රෝන දහයක්, ප්‍රෝටෝන දහසයක් හා ජල අණු අටක් කැපේ. දෙපස ඉතිරි ආරෝපණය +8 ය.',
        '2Mn²⁺ + 5PbO₂ + 4H⁺ → 2MnO₄⁻ + 5Pb²⁺ + 2H₂O • Mn²⁺ ∶ PbO₂ = 2 ∶ 5 • Mn²⁺ + 4H₂O → MnO₄⁻ + 8H⁺ + 5e⁻ • PbO₂ + 4H⁺ + 2e⁻ → Pb²⁺ + 2H₂O',
      ],
      [
        "In ammonium nitrate nitrogen occurs as −3 and +5. Nitrous oxide has average +1. In basic solution chromate and dichromate interconvert without changing chromium's +6 state. Manganese reaches +7. A mean oxidation number can hide two different nitrogen environments. The chromate change is an acid–base equilibrium. Acid favours orange dichromate and alkali favours yellow chromate.",
        'ඇමෝනියම් නයිට්‍රේට්හි නයිට්‍රජන් −3 හා +5 වේ. නයිට්‍රස් ඔක්සයිඩ්හි සාමාන්‍යය +1 යි. ක්‍රෝමේට් හා ඩයික්‍රෝමේට් අතර මාරුවේදී Cr හි +6 වෙනස් නොවේ. මධ්‍යන්‍ය ඔක්සිකරණ අංකය යටතේ වෙනස් නයිට්‍රජන් පරිසර දෙකක් තිබිය හැකිය. ක්‍රෝමේට් වෙනස අම්ල භෂ්ම සමතුලිතතාවකි. අම්ලයෙන් තැඹිලි ඩයික්‍රෝමේට් ද ක්ෂාරයෙන් කහ ක්‍රෝමේට් ද වැඩි වේ.',
        'NH₄NO₃ → N₂O + 2H₂O • Cr₂O₇²⁻ + 2OH⁻ ⇌ 2CrO₄²⁻ + H₂O • As [Ar]3d¹⁰4s²4p³ • Mn [Ar]3d⁵4s² • Mn₂O₇ • NH₄⁺ · x + 4 = +1 • NO₃⁻ · x − 6 = −1 • N₂O · 2x − 2 = 0 • Mn₂O₇ · 2x − 14 = 0',
      ],
    ],
  },
  {
    title: ['States of matter', 'පදාර්ථයේ අවස්ථා'],
    unit: 4,
    pages: [
      [
        "A substance changes state when the balance between particle motion and intermolecular attraction changes. Melting, evaporation and sublimation absorb energy. Reverse changes release it. At constant pressure heat supplied during a pure substance's phase change increases potential energy while the temperature stays constant. A vapour changing directly to solid undergoes deposition.",
        'අංශු චලිතය හා අණු අතර ආකර්ෂණය අනුව අවස්ථාව වෙනස් වේ. ද්‍රවණය, වාෂ්පීකරණය හා ඌර්ධ්වපාතනය ශක්තිය උරාගනී. ප්‍රතිවිරුද්ධ වෙනස්වීම් ශක්තිය මුදාහරී. නියත පීඩනයේදී ශුද්ධ ද්‍රව්‍යයක අවස්ථා විපර්යාසයට දෙන තාපයෙන් විභව ශක්තිය වැඩි වන අතර උෂ්ණත්වය නියතව පවතී. වාෂ්පයක් කෙළින්ම ඝනයක් වීම නිධිභවනයයි.',
        'solid ⇌ liquid ⇌ gas • solid ⇌ gas',
      ],
      [
        'Compare solid, liquid and gas by shape, volume, density and compressibility. Only a gas readily contracts under pressure. Both liquids and gases flow. Solids have a definite shape and volume. Liquids keep their volume and take the shape of the occupied part of the vessel. Gases occupy the entire vessel. Solids and liquids are generally much denser than gases.',
        'ඝන, ද්‍රව හා වායු හැඩය, පරිමාව, ඝනත්වය හා සම්පීඩ්‍යතාව අනුව සසඳන්න. පීඩනයෙන් පහසුවෙන් හැකිළෙන්නේ වායුවයි. ද්‍රව හා වායු ගලායයි. ඝනවල හැඩය හා පරිමාව නිශ්චිතය. ද්‍රව පරිමාව රඳවා ගනිමින් බඳුනේ අල්ලාගත් කොටසේ හැඩය ගනී. වායු මුළු බඳුනම පුරවයි. ඝන හා ද්‍රවවල ඝනත්වය සාමාන්‍යයෙන් වායුවලට වඩා බොහෝ වැඩිය.',
        '',
      ],
      [
        "For an ideal gas use absolute temperature and consistent pressure and volume units. Boyle's law fixes temperature and amount. The compressibility factor is unity. On a pressure–volume graph each point on one isotherm has the same product PV. The curve is a rectangular hyperbola.",
        'පරිපූර්ණ වායුවට නිරපේක්ෂ උෂ්ණත්වය යොදන්න. බොයිල් නියමයේ උෂ්ණත්වය හා මවුල ගණන නියතය. සම්පීඩ්‍යතා සාධකය එකයි. පීඩන පරිමා ප්‍රස්තාරයේ එකම සමෝෂ්ණ රේඛාවක සෑම ලක්ෂ්‍යයකම PV ගුණිතය නියතය. එය සෘජුකෝණී බහුවලයකි.',
        'PV = nRT • R = 8.314 Pa m³ mol⁻¹ K⁻¹ • Z = PV/nRT = 1 • P₁V₁ = P₂V₂ • 1 dm³ = 10⁻³ m³ • 1 cm³ = 10⁻⁶ m³ • 1 kPa dm³ = 1 J • V₂ = ½V₁ ⇒ P₂ = 2P₁',
      ],
      [
        "Pressure against reciprocal volume gives a straight line. Charles's law gives a straight line through zero for volume against kelvin temperature at constant pressure. Extrapolating the straight line on a Celsius scale gives zero volume at −273.15 °C. A real gas condenses before reaching this intercept at ordinary pressure.",
        'පීඩනය හා පරිමාවේ පරස්පරය අතර සරල රේඛාවකි. චාල්ස් නියමයට නියත පීඩනයේ පරිමාව කෙල්වින් උෂ්ණත්වයට සමානුපාතිකය. සෙල්සියස් පරිමාණයේ සරල රේඛාව දිගු කළ විට −273.15 °C හි පරිමාව ශූන්‍ය වේ. සාමාන්‍ය පීඩනයේදී සැබෑ වායුවක් එම ලක්ෂ්‍යයට පෙර ද්‍රව වේ.',
        'P ∝ 1/V • V₁/T₁ = V₂/T₂ • T/K = t/°C + 273.15 • V₂ = V₁(T₂/T₁) • V(t) = V₀(1 + t/273.15)',
      ],
      [
        "Avogadro's law. Equal gas volumes at equal temperature and pressure contain equal numbers of molecules, even when the masses differ. At a common temperature and pressure a mole each of oxygen, nitrogen and helium occupies the same ideal volume. Their respective masses are approximately 32, 28 and 4 grams.",
        'ඇවගාඩ්‍රෝ නියමය අනුව එකම උෂ්ණත්වයේ හා පීඩනයේ සමාන වායු පරිමාවල ස්කන්ධ වෙනස් වුවද අණු ගණන් සමානය. එකම උෂ්ණත්වයේ හා පීඩනයේ ඔක්සිජන්, නයිට්‍රජන් හා හීලියම් මවුල එක බැගින් සමාන පරිමා ගනී යැයි පරිපූර්ණ වායු ආකෘතියෙන් ලැබේ. ඒවායේ ස්කන්ධ පිළිවෙළින් ග්‍රෑම් 32, 28 හා 4 පමණය.',
        'V ∝ N ∝ n • N = nNₐ • Vₘ = RT/P • Nₐ ≈ 6.022 × 10²³ mol⁻¹ • 273.15 K, 101325 Pa → 22.414 dm³ mol⁻¹ • 273.15 K, 100000 Pa → 22.711 dm³ mol⁻¹',
      ],
      [
        'Compare gas graphs by slope. At fixed amount, higher temperature raises the pressure curve. Higher pressure reduces the slope of volume against absolute temperature. At fixed volume the steeper pressure–temperature line has greater n/V. At fixed pressure the steeper volume–temperature line has greater n/P.',
        'නියත මවුල ගණනක උෂ්ණත්වය වැඩි විට පීඩන වක්‍රය ඉහළ යයි. පීඩනය වැඩි විට පරිමා හා උෂ්ණත්ව ප්‍රස්තාරයේ අනුක්‍රමණය අඩුවේ. නියත පරිමාවේදී වැඩි බෑවුම ඇති පීඩන උෂ්ණත්ව රේඛාවේ n/V වැඩිය. නියත පීඩනයේදී වැඩි බෑවුම ඇති පරිමා උෂ්ණත්ව රේඛාවේ n/P වැඩිය.',
        'P = nRT(1/V) • V = (nR/P)T • V = (nRT)(1/P) • P/T = nR/V • V/n = RT/P • PV/T = nR',
      ],
      [
        "Dalton's law. Each ideal gas contributes its own partial pressure in the common volume. Divide its amount by total moles to find its mole fraction. These relations assume the components do not react and share a common temperature. In a one-to-three mole mixture the partial pressures are one quarter and three quarters of the total.",
        'ඩෝල්ටන් නියමයට මුළු පීඩනය එක් එක් වායුවේ ආංශික පීඩන එකතුවයි. මවුල භාගයට එක් එක් මවුල ගණන මුළු ගණනෙන් බෙදන්න. සංරචක අතර ප්‍රතික්‍රියා නොවන බවත් උෂ්ණත්වය පොදු බවත් මෙහි උපකල්පනය කරයි. එකට තුන මවුල මිශ්‍රණයක ආංශික පීඩන මුළු පීඩනයෙන් හතරෙන් එකක් හා හතරෙන් තුනකි.',
        'P = ΣPᵢ • xᵢ = nᵢ/Σn • Pᵢ = xᵢP • Σxᵢ = 1 • PₐV = nₐRT • PᵦV = nᵦRT • P = (nₐ + nᵦ)RT/V • Pₐ/P = nₐ/(nₐ + nᵦ)',
      ],
      [
        'In the oxygen collection apparatus, gas from the heated solid displaces water. The displaced volume measures wet gas. Equal water levels balance internal and external pressure. Read the displaced water volume after the collected gas reaches the measured temperature. Air initially present in the apparatus can make the result too high. A leak gives too little collected gas.',
        'ඔක්සිජන් එකතු කිරීමේ උපකරණයේ රත් කළ ඝනයෙන් ලැබෙන වායුව ජලය විස්ථාපනය කරයි. ජල මට්ටම් සමාන විට ඇතුළත හා පිටත පීඩන සමානය. එක්රැස් වූ වායුව මනින ලද උෂ්ණත්වයට පැමිණි පසු විස්ථාපිත ජල පරිමාව කියවන්න. උපකරණයේ මුලින් තිබූ වාතය නිසා අගය වැඩි විය හැකිය. කාන්දුවකින් ලැබෙන වායුව අඩු වේ.',
        '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂ • n(O₂) = ½n(KMnO₄) • V(gas) = V(water displaced) • P(wet) = P(O₂) + P(H₂O)',
      ],
      [
        'Subtract water vapour pressure from the wet gas pressure. In the magnesium exercise one mole of metal gives one mole of hydrogen. Relate the measured mass to dry gas volume. For the inverted tube read the vertical separation of the two water surfaces and record the gas volume, water temperature and atmospheric pressure. Use the water vapour pressure at that temperature.',
        'තෙත් වායුවේ පීඩනයෙන් ජල වාෂ්ප පීඩනය අඩු කරන්න. මැග්නීසියම් මවුලයකට හයිඩ්‍රජන් මවුලයක් ලැබේ. වියළි වායු පරිමාවට ස්කන්ධය ගළපන්න. යටිකුරු නළයේ ජල පෘෂ්ඨ දෙක අතර සිරස් උස, වායු පරිමාව, ජල උෂ්ණත්වය හා වායුගෝලීය පීඩනය සටහන් කරන්න. එම උෂ්ණත්වයට අදාළ ජල වාෂ්ප පීඩනය යොදාගන්න.',
        'P(O₂) = Pₐₜₘ − P(H₂O) • Mg + 2HCl → MgCl₂ + H₂ • n(O₂) = [Pₐₜₘ − P(H₂O)]V/RT • n(Mg) = n(H₂) = m(Mg)/M(Mg) • Vₘ = V/n',
      ],
      [
        'When water stands higher inside, subtract the liquid head as well. Convert the dry volume to the stated reference temperature and pressure before using molar volume. If the water level inside is lower, the sign of the head correction reverses. Use metres for height and kilograms per cubic metre for density when pressure is in pascals.',
        'ඇතුළත ජල මට්ටම වැඩි නම් ජල කඳේ පීඩනය ද අඩු කරන්න. මවුලික පරිමාව යෙදීමට පෙර සම්මත තත්ත්වයට හරවන්න. ඇතුළත ජල මට්ටම අඩු නම් ද්‍රව කඳට අදාළ නිවැරදි කිරීමේ ලකුණ මාරු වේ. පීඩනය පැස්කල්වලින් නම් උස මීටරවලින් හා ඝනත්වය ඝන මීටරයකට කිලෝග්‍රෑම්වලින් ගන්න.',
        'P(H₂) = Pₐₜₘ − ρgh − P(H₂O) • P₁V₁/T₁ = P₂V₂/T₂ • M(Mg) = mRT/PV • P(wet) + ρgh = Pₐₜₘ • V₂ = P₁V₁T₂/(P₂T₁) • M = mVₘ/V₂',
      ],
      [
        'Diffusion and random particle motion support kinetic theory. Ammonia travels faster than hydrogen chloride, so the white ammonium chloride ring forms nearer the hydrogen chloride end. Small suspended particles show irregular Brownian motion because molecular impacts on opposite sides are unequal at each instant. Diffusion produces net transport from high to low concentration.',
        'විසරණය චාලක වාදයට සාක්ෂියකි. ඇමෝනියා වේගයෙන් ගමන් කරන නිසා සුදු ඇමෝනියම් ක්ලෝරයිඩ් වළල්ල හයිඩ්‍රජන් ක්ලෝරයිඩ් අන්තයට ළං වේ. අවලම්බිත කුඩා අංශුවක දෙපසට එක් එක් මොහොතේ අසමාන අණුක ගැටුම් සිදුවන නිසා අක්‍රමවත් බ්‍රවුනීය චලිතය පෙනේ. විසරණයේ ශුද්ධ ගමන වැඩි සාන්ද්‍රණයේ සිට අඩු සාන්ද්‍රණයටය.',
        'NH₃ + HCl → NH₄Cl',
      ],
      [
        'Ideal particles have negligible volume, move randomly and collide elastically. Wall impacts transfer momentum. The three equal directional contributions explain the factor one third. For a cube of side L, divide momentum transferred per hit by the time between hits on the same face. Sum over molecules and divide by the wall area L².',
        'පරිපූර්ණ වායුවේ අංශු පරිමාව නොගිණිය හැක. චලිතය අහඹුය. ගැටුම් ප්‍රත්‍යාස්ථය. බිත්තිවලට ගම්‍යතාව මාරුවේ. දිශා තුනේ දායකත්වය සමානය. පැත්ත L වූ ඝනකයක එකම බිත්තියට ගැටීම් දෙකක් අතර කාලයෙන් එක් ගැටුමකදී දෙන ගම්‍යතාව බෙදන්න. සියලු අණු සඳහා එකතු කර බිත්තියේ L² වර්ගඵලයෙන් බෙදන්න.',
        'P = Nm⟨c²⟩/(3V) = ρ⟨c²⟩/3 • Δpₓ = 2mcₓ • Δt = 2L/cₓ • Fₓ = mcₓ²/L • ⟨cₓ²⟩ = ⟨c²⟩/3',
      ],
      [
        'Equate kinetic pressure to ideal pressure. Root mean square speed rises with temperature and falls with molar mass. Use kilograms per mole. Use 0.002 and 0.032 kg per mole for the two gases. At the same temperature a sixteenfold increase in molar mass gives a fourfold decrease in speed.',
        'චාලක හා පරිපූර්ණ පීඩන සම කරන්න. මධ්‍යන්‍ය වර්ගයේ වර්ගමූල ප්‍රවේගය උෂ්ණත්වය සමඟ වැඩිවේ. මවුලික ස්කන්ධය කිලෝග්‍රෑම් ඒකකයෙන් ගන්න. වායු දෙකටම පිළිවෙළින් මවුලයකට කිලෝග්‍රෑම් 0.002 හා 0.032 ගන්න. එකම උෂ්ණත්වයේ මවුලික ස්කන්ධය දහසය ගුණ වූ විට වේගය හතරෙන් එකක් වේ.',
        'cᵣₘₛ = √(3RT/M) • c(H₂)/c(O₂) ≈ 4 • ρ = PM/RT • ⟨c²⟩ = 3P/ρ • 300 K · H₂ ≈ 1934 m s⁻¹ · O₂ ≈ 484 m s⁻¹',
      ],
      [
        'Square every speed, average the squares and take the root. Equal absolute temperatures imply equal mean translational kinetic energies, even for molecules of different mass.',
        'එක් එක් වේගය වර්ග කර සාමාන්‍යයේ වර්ගමූලය ගන්න. එකම කෙල්වින් උෂ්ණත්වයේ වෙනස් ස්කන්ධ ඇති අණුවලත් මධ්‍යන්‍ය උත්තාරණ චාලක ශක්ති සමානය.',
        '⟨c²⟩ = Σcᵢ²/N • ½m⟨c²⟩ = 3kT/2 • Eₘ = 3RT/2 • k = R/Nₐ • PV = NkT • ⅓Nm⟨c²⟩ = NkT • ½Nm⟨c²⟩ = ³⁄₂nRT',
      ],
      [
        'On a Maxwell speed distribution, heating lowers and broadens the peak and moves it right. Total area is unchanged for a fixed population. Lighter gases peak at higher speed. The peak marks the most probable speed. The area between any two speeds gives the number or fraction in that interval, according to the vertical scale. Heating increases the area in the fast tail.',
        'මැක්ස්වෙල් ව්‍යාප්තිය රත් කළ විට පළල් වේ. ශිඛරය පහළට හා දකුණට යයි. අණු ගණන නියත නම් වර්ගඵලය නොවෙනස්ය. සැහැල්ලු වායු ශිඛරය වැඩි වේගයක ඇත. මුදුන බහුලතම වේගය දක්වයි. වේග දෙකක් අතර වර්ගඵලය සිරස් පරිමාණය අනුව එම පරාසයේ අණු ගණන හෝ භාගය වේ. රත් කළ විට වැඩි වේග අන්තයේ වර්ගඵලය වැඩි වේ.',
        'cₘₚ < c̄ < cᵣₘₛ • cₘₚ = √(2RT/M) • c̄ = √(8RT/πM) • cᵣₘₛ = √(3RT/M)',
      ],
      [
        'Real gases deviate most at high pressure and low temperature. Van der Waals corrects for attractions by increasing the pressure term and for finite molecular size by reducing available volume. The parameter a reflects attractions and b the excluded volume per mole. In a dilute gas the correction terms become small compared with the ideal terms.',
        'ඉහළ පීඩන හා අඩු උෂ්ණත්වවලදී අපගමනය වැඩිය. වැන් ඩ වාල්ස් ආකර්ෂණ සඳහා පීඩන පදය වැඩි කරයි. අණුවල පරිමාව සඳහා ලැබෙන ඉඩ අඩු කරයි. a පරාමිතියෙන් ආකර්ෂණ ද b මගින් මවුලයකට අහිමි වන නිදහස් පරිමාව ද නිරූපණය වේ. අඩු ඝනත්වයකදී නිවැරදි කිරීම් සාපේක්ෂව කුඩා වේ.',
        '(P + an²/V²)(V − nb) = nRT • P = nRT/(V − nb) − a(n/V)² • Z < 1 · attractions • Z > 1 · excluded volume • P → 0 ⇒ Z → 1',
      ],
      [
        "Graham's law compares effusion at the same temperature. For equal times, distance ratios in the diffusion tube approximate the inverse square root of the molar mass ratio. For equal volumes the faster gas takes less time. In the tube the two gases travel for equal times. The ammonium chloride ring is about 40.5% of the tube length from the HCl end in the simplified model.",
        'ග්‍රැහැම් නියමයට එකම උෂ්ණත්වයේ නිස්සරණ වේග අනුපාතය මවුලික ස්කන්ධ අනුපාතයේ පරස්පර වර්ගමූලයයි. සමාන කාලයට විසරණ දුරෙන් එය ඇස්තමේන්තු කළ හැක. සමාන පරිමා ගමන් කිරීමට වේගවත් වායුවට අඩු කාලයක් යයි. නළයේ වායු දෙක ගමන් කරන්නේ සමාන කාලයකි. සරල ආකෘතිය අනුව වළල්ල HCl අන්තයේ සිට නළ දිගෙන් 40.5% පමණ දුරිනි.',
        'r₁/r₂ = √(M₂/M₁) • d(NH₃)/d(HCl) ≈ √(36.5/17) ≈ 1.47 • r₁/r₂ = t₂/t₁ • d(NH₃) + d(HCl) = L • d(HCl) ≈ L/2.47 ≈ 0.405L',
      ],
    ],
  },
  {
    title: ['Energetics and enthalpy', 'ශක්ති විද්‍යාව හා එන්තැල්පිය'],
    unit: 5,
    pages: [
      [
        'Choose a system and its surroundings. An open system exchanges matter and energy, a closed one exchanges energy only and an isolated one exchanges neither. Heat and work transfer energy. With pressure–volume work alone, heat at constant volume equals the internal energy change. At constant pressure it equals the enthalpy change. A system doing expansion work loses energy.',
        'විවෘත පද්ධතිය වටපිටාව සමඟ පදාර්ථය හා ශක්තිය හුවමාරු කරයි. සංවෘත පද්ධතිය ශක්තිය පමණක් හුවමාරු කරයි. ඒකලිත පද්ධතිය දෙකම හුවමාරු නොකරයි. පීඩන පරිමා කාර්යය පමණක් සිදුවන විට නියත පරිමාවේ තාපය අභ්‍යන්තර ශක්ති වෙනසට සමානය. නියත පීඩනයේ එය එන්තැල්පි වෙනසට සමානය. ප්‍රසාරණ කාර්යය කරන පද්ධතියට ශක්තිය අහිමි වේ.',
        'ΔU = q + w • H = U + PV • qᵥ = ΔU • qₚ = ΔH • w = −PₑₓₜΔV',
      ],
      [
        'Read the enthalpy diagram from reactants to products. Lower products mean exothermic change, higher products endothermic. The barrier above reactants is activation energy. A catalyst supplies an alternative pathway with a lower barrier. The enthalpies of the reactants and products remain unchanged.',
        'ප්‍රතිඵල ප්‍රතික්‍රියකවලට වඩා පහළ නම් තාපදායකය. ඉහළ නම් තාපාවශෝෂකය. ප්‍රතික්‍රියකවල සිට මුදුනට ශක්ති වෙනස සක්‍රියන ශක්තියයි. උත්ප්‍රේරකයක් අඩු බාධකයක් ඇති වෙනත් මාර්ගයක් ලබා දෙයි. ප්‍රතික්‍රියක හා ඵලවල එන්තැල්පි නොවෙනස් වේ.',
        'ΔH = H(products) − H(reactants) • ΔH < 0 ↓ • ΔH > 0 ↑ • ΔH = Eₐ(forward) − Eₐ(reverse) • ΔH(reverse) = −ΔH(forward)',
      ],
      [
        'Specify the standard state, physical phase and temperature. The tables use 298.15 K. Distinguish the older atmosphere convention from one bar. Specify the reference allotrope. Under these conditions graphite is the reference for carbon. Diamond has a different enthalpy. The superscript standard symbol does not by itself specify temperature.',
        'සම්මත අවස්ථාව, භෞතික තත්ත්වය හා උෂ්ණත්වය සඳහන් කරන්න. වගුවල 298.15 K යෙදේ. වායුගෝල පීඩන ඒකකය බාර් එකෙන් වෙනස්ය. සම්මත බහුරූපය සඳහන් කරන්න. මෙහි කාබන් සඳහා යොදාගන්නේ මිනිරන්ය. දියමන්තියේ එන්තැල්පිය වෙනස්ය. සම්මත ලකුණ පමණක් උෂ්ණත්වය නියම නොකරයි.',
        '1 atm = 101325 Pa • 1 bar = 100000 Pa • c° = 1 mol dm⁻³ • 25 °C = 298.15 K • ΔfH°[O₂(g)] = 0 • ΔfH°[C(graphite)] = 0',
      ],
      [
        "Hess's law gives the same overall enthalpy by any route. Reverse an equation to change the sign. Multiply enthalpy with the coefficients. Formation refers to one mole from elements in reference states. Add the first two steps and cancel carbon monoxide. The result has the same starting and ending states as direct combustion of graphite.",
        'හෙස් නියමයට සමස්ත එන්තැල්පිය මාර්ගයෙන් ස්වායත්තය. සමීකරණය හරවන විට ලකුණ මාරු කරන්න. සෑදීමේ එන්තැල්පිය මූලද්‍රව්‍යවලින් මවුලයක් සෑදීමට අදාළය. පළමු පියවර දෙක එකතු කර කාබන් මොනොක්සයිඩ් කපා හරින්න. එවිට මිනිරන් සෘජුව දහනය කිරීමේ ආරම්භක හා අවසාන තත්ත්වම ලැබේ.',
        'ΔᵣH° = ΣνΔfH°(products) − ΣνΔfH°(reactants) • C + ½O₂ → CO • CO + ½O₂ → CO₂ • C + O₂ → CO₂ • ΔfH°(CO) = ΔfH°(CO₂) − ΔcH°(CO)',
      ],
      [
        "Balance formation for one mole of product. For combustion use one mole of fuel and excess oxygen. Water's state affects the answer.",
        'සෑදීමේදී ඵල මවුලයකටත් දහනයේදී ඉන්ධන මවුලයකටත් තුලනය කරන්න. ජලයේ භෞතික තත්ත්වය අගයට බලපායි.',
        'C(graphite) + O₂ → CO₂ • H₂ + ½O₂ → H₂O(l) • 6C + 6H₂ + 3O₂ → C₆H₁₂O₆ • CH₄ + 2O₂ → CO₂ + 2H₂O • C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O • S(s) + O₂(g) → SO₂(g) • 2C + 3H₂ + ½O₂ → C₂H₅OH(l) • C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O • C₂H₄ + 3O₂ → 2CO₂ + 2H₂O • C₃H₈ + 5O₂ → 3CO₂ + 4H₂O • C₂H₂ + ⁵⁄₂O₂ → 2CO₂ + H₂O',
      ],
      [
        'Sublimation changes solid to gas. Atomisation produces one mole of gaseous atoms. First ionisation removes an electron from each gaseous atom. For iodine separate two steps. Convert the molecular solid to gaseous molecules, then break the bond. Halve the result to obtain one mole of atoms.',
        'ඌර්ධ්වපාතනයෙන් ඝනය වායුවක් වේ. පරමාණුකරණයෙන් වායු පරමාණු මවුලයක් ලැබේ. පළමු අයනීකරණයෙන් ඉලෙක්ට්‍රෝනයක් ඉවත් වේ. අයඩින් සඳහා පියවර දෙක වෙන් කරන්න. අණුක ඝනය වායු අණු බවට හරවා පසුව බන්ධනය බිඳින්න. පරමාණු මවුලයක් සඳහා ප්‍රතිඵලය දෙකෙන් බෙදන්න.',
        'I₂(s) → I₂(g) • ½I₂(s) → I(g) • Na(g) → Na⁺(g) + e⁻ • Na(s) → Na(g) • ½Cl₂(g) → Cl(g) • ½H₂(g) → H(g) • ΔₐₜH(I) = ½[ΔₛᵤbH(I₂) + D(I–I)]',
      ],
      [
        'Second ionisation starts with a positive ion. Electron gain starts with a gaseous species. Lattice formation releases the energy required for lattice dissociation in reverse. The first electron added to chlorine is attracted to a neutral atom. A second electron added to oxygen must overcome the repulsion of an existing negative ion.',
        'දෙවන අයනීකරණය ධන අයනයෙන් ඇරඹේ. ඉලෙක්ට්‍රෝන ලබාගන්නේ වායු අංශුවකි. දැලිස බිඳීමට අවශ්‍ය ශක්තිය දැලිස සෑදීමේදී නිදහස් වේ. ක්ලෝරීන් වෙත එන පළමු ඉලෙක්ට්‍රෝනය උදාසීන පරමාණුවට ආකර්ෂණය වේ. ඔක්සිජන්ට එක් වන දෙවන ඉලෙක්ට්‍රෝනයට පවතින ඍණ අයනයේ විකර්ෂණය ජයගත යුතුය.',
        'Mg⁺ → Mg²⁺ + e⁻ • Cl(g) + e⁻ → Cl⁻(g) • Na⁺(g) + Cl⁻(g) → NaCl(s) • NaCl(s) → Na⁺(g) + Cl⁻(g) • ΔₗₐₜₜH(formation) = −ΔₗₐₜₜH(dissociation) • O⁻(g) + e⁻ → O²⁻(g)',
      ],
      [
        'Breaking one mole of a specified gaseous bond requires energy. Forming that bond releases the same amount. For a diatomic gas compare dissociation with atomisation. Successive C–H dissociations in methane leave different fragments, so the energy required at each step need not be identical.',
        'වායු බන්ධන මවුලයක් බිඳීමට ශක්තිය අවශ්‍යය. එම බන්ධන සෑදීමේදී සමාන ශක්තියක් පිටවේ. ද්විපරමාණුක වායුවක පරමාණුකරණය සඳහා අඩක් ගන්න. මීතේන්හි C–H බන්ධන එකින් එක බිඳීමේදී විවිධ කොටස් ඉතිරි වන බැවින් එක් එක් පියවර සඳහා අවශ්‍ය ශක්තිය වෙනස් විය හැකිය.',
        'H₂(g) → 2H(g) • ΔₐₜH = ½D(H–H) • H(g) + H(g) → H₂(g) · ≈ −436 kJ mol⁻¹ • ½H₂(g) → H(g) · ≈ +218 kJ mol⁻¹ • CH₄(g) → CH₃(g) + H(g) • CH₃(g) → CH₂(g) + H(g)',
      ],
      [
        'Mean bond enthalpies average different environments. Hydration transfers gaseous ions to water. Combine lattice dissociation with hydration to find solution enthalpy. Water molecules direct their oxygen ends toward cations and hydrogen ends toward anions. Hydration releases energy. Dissolution can take in heat if separating the lattice requires more.',
        'මධ්‍යන්‍ය බන්ධන එන්තැල්පිය වෙනස් පරිසරවල සාමාන්‍යයයි. සජලනයෙන් වායු අයන ජලීය වේ. දැලිස විඝටනයට සජලනය එකතු කර ද්‍රාවණ එන්තැල්පිය ගන්න. ජල අණුවේ ඔක්සිජන් අන්තය ධන අයන වෙතත් හයිඩ්‍රජන් අන්ත ඍණ අයන වෙතත් හැරේ. සජලනයෙන් ශක්තිය පිට වේ. දැලිස වෙන් කිරීමට ඊට වඩා ශක්තිය අවශ්‍ය නම් දිය වීමෙන් තාපය අවශෝෂණය වේ.',
        'Na⁺(g) → Na⁺(aq) • ΔₛₒₗH = ΔₗₐₜₜH(diss) + ΣΔₕᵧdH • ΔᵣH ≈ ΣD(broken) − ΣD(formed) • Cl⁻(g) → Cl⁻(aq) • NaCl(s) → Na⁺(aq) + Cl⁻(aq) • ΔₛₒₗH(NaCl) = ΔₗₐₜₜH(diss) + ΔₕᵧdH(Na⁺) + ΔₕᵧdH(Cl⁻)',
      ],
      [
        'Vaporisation and fusion are endothermic. For neutralisation count moles of water formed. Strong acid and strong base yield about −57 kJ per mole of water. Heat capacity refers to the whole sample and specific heat capacity to unit mass. Weak electrolytes may require energy to ionise, changing the net heat released per mole of water.',
        'වාෂ්පීකරණය හා විලයනය තාපාවශෝෂකය. උදාසීනකරණයේදී සෑදෙන ජල මවුල ගණන ගන්න. ප්‍රබල අම්ල හා භස්ම සඳහා මවුලයකට ආසන්නව −57 kJ ලැබේ. තාප ධාරිතාව මුළු නියැදියටත් විශිෂ්ට තාප ධාරිතාව ඒකක ස්කන්ධයකටත් අදාළය. දුබල විද්‍යුත් විච්ඡේද්‍ය අයනීකරණයට ශක්තිය අවශ්‍ය විය හැකි බැවින් ජල මවුලයකට නිකුත් වන ශුද්ධ තාපය වෙනස් වේ.',
        'Br₂(l) → Br₂(g) • Al(s) → Al(l) • H⁺ + OH⁻ → H₂O • ΔᵥₐₚH(Br₂) ≈ +30.9 kJ mol⁻¹ • ΔfusH(Al) ≈ +10.7 kJ mol⁻¹ • C = q/ΔT • c = q/(mΔT) • ΔₙₑᵤₜH ≈ −57.3 kJ mol⁻¹',
      ],
      [
        "Calorimetry with solid sodium hydroxide and hydrochloric acid. Ten grams provides 0.25 mol. A 250 g solution gains 1050 J per kelvin. Reverse the sign for the reaction. Use the stated density approximation of one gram per cubic centimetre and neglect the cup's heat capacity. Equal amounts react completely. Divide joules by 1000 to report kilojoules.",
        'ඝන සෝඩියම් හයිඩ්‍රොක්සයිඩ් ග්‍රෑම් දහයක මවුල 0.25 කි. ද්‍රාවණය කෙල්වින් එකකට ජූල් 1050 ක් ලබාගනී. ප්‍රතික්‍රියාව සඳහා ලකුණ මාරු කරන්න. ඝන සෙන්ටිමීටරයකට ග්‍රෑම් එකක් ලෙස දුන් ඝනත්ව ආසන්නය ගෙන බඳුනේ තාප ධාරිතාව නොසලකන්න. සමාන මවුල ගණන් සම්පූර්ණයෙන් ප්‍රතික්‍රියා කරයි. කිලෝජූල් ලබා ගැනීමට ජූල් අගය 1000න් බෙදන්න.',
        'q = mcΔT • ΔH₁ = −(0.250 × 4200 × ΔT)/(0.25 × 1000) = −4.2ΔT kJ mol⁻¹ • NaOH(s) + HCl(aq) → NaCl(aq) + H₂O(l) • n(NaOH) = 10.0/40.0 = 0.250 mol • n(HCl) = 1.00 × 250/1000 = 0.250 mol • q(solution) = 1050ΔT J • ΔH = −q(solution)/n',
      ],
      [
        'Compare direct reaction with dissolving the solid and then neutralising. For 125 g and 250 g solutions use separate temperature rises. Heat loss reduces the measured magnitude. For the second route dissolve the same amount in the first 125 cm³. Combine it with 125 cm³ of acid for the neutralisation calculation. Compare molar enthalpies after dividing each heat by 0.250 mol and reversing the sign.',
        'සෘජු ප්‍රතික්‍රියාව ඝනය දියකර පසුව උදාසීන කිරීම සමඟ සසඳන්න. ද්‍රාවණ දෙකේ උෂ්ණත්ව වැඩිවීම් වෙන වෙනම ගන්න. තාප හානියෙන් මනින විශාලත්වය අඩුවේ. දෙවන මාර්ගයේ එම මවුල ගණනම පළමු ඝන සෙන්ටිමීටර 125 තුළ දිය වේ. උදාසීනකරණයට ඊට අම්ලය ඝන සෙන්ටිමීටර 125ක් එක් වේ. එක් එක් තාපය මවුල 0.250න් බෙදා ලකුණ මාරු කර මවුලික එන්තැල්පි සසඳන්න.',
        'ΔH₂ = −2.1ΔT₂ • ΔH₃ = −4.2ΔT₃ • ΔH₁ = ΔH₂ + ΔH₃ • NaOH(s) → NaOH(aq) • q₂ = 0.125 × 4200ΔT₂ = 525ΔT₂ J • n(HCl) = 2.00 × 0.125 = 0.250 mol • NaOH(aq) + HCl(aq) → NaCl(aq) + H₂O(l) • q₃ = 0.250 × 4200ΔT₃ = 1050ΔT₃ J',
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
        'Use the highest priority functional group as the IUPAC suffix. Express lower groups by prefixes such as oxo, hydroxy, amino and cyano. For example, a molecule with both –COOH and –OH takes the acid suffix. The alcoholic –OH is named hydroxy with a position number.',
        'IUPAC නාමයේ ඉහළම ප්‍රමුඛතාව ඇති ක්‍රියාකාරී කාණ්ඩය ප්‍රත්‍යය වේ. අනෙක්වා ඔක්සෝ, හයිඩ්‍රොක්සි, ඇමයිනෝ, සයනෝ වැනි උපසර්ග වේ. උදාහරණයක් ලෙස –COOH හා –OH දෙකම ඇති විට අම්ලයේ ප්‍රත්‍යය යොදන්න. ඇල්කොහොලයේ –OH කාණ්ඩය එහි ස්ථාන අංකය සමග හයිඩ්‍රොක්සි ලෙස නම් කරන්න.',
        '–COOH > –COOR > –COX > –CONH₂ > –CN > –CHO > >C=O > –OH > –NH₂ • –COOH · carboxylic acid · කාබොක්සිලික් අම්ලය · -oic acid • –COOR · ester · එස්ටරය · alkyl alkanoate • –COX · acyl halide · ඇසිල් හේලයිඩය · -oyl halide • –CONH₂ · amide · ඇමයිඩය · -amide / carbamoyl- • –C≡N · nitrile · නයිට්‍රයිලය · -nitrile / cyano- • –CHO · aldehyde · ඇල්ඩිහයිඩය · -al / formyl- • >C=O · ketone · කීටෝනය · -one / oxo- • –OH · alcohol · ඇල්කොහොලය · -ol / hydroxy- • –NH₂ · amine · ඇමීනය · -amine / amino- • –OR · ether · ඊතරය · alkoxy- • C≡C · -yne • C=C · -ene',
      ],
      [
        'Choose a parent chain containing the principal group and multiple bonds. Number from the end giving the principal group the lowest locant. Count each repeated substituent separately. Give its position for every occurrence. Ignore di-, tri- and tetra- when alphabetising simple substituents.',
        'ප්‍රධාන කාණ්ඩය හා බහු බන්ධන සහිත මව් දාමය ගන්න. ප්‍රධාන කාණ්ඩයට අඩුම අංකය ලැබෙන අගින් අංක කරන්න. නැවත යෙදෙන එකම ආදේශකය වෙන වෙනම ගණන් කර එක් එක් ස්ථානයට අංකයක් ලියන්න. සරල ආදේශක ඉංග්‍රීසි අකාරාදියට සැකසීමේදී di-, tri- හා tetra- නොසලකන්න.',
        '1–10 • meth, eth, prop, but, pent, hex, hept, oct, non, dec • ane, ene, yne • 1 meth- · 2 eth- · 3 prop- · 4 but- · 5 pent- • 6 hex- · 7 hept- · 8 oct- · 9 non- · 10 dec- • C–C → -ane • C=C → -ene • C≡C → -yne • 2 di- · 3 tri- · 4 tetra-',
      ],
      [
        'List substituents alphabetically. Separate numbers with commas and numbers from words with hyphens. Include carboxyl carbon in chain length. Drop the final e of an alkane before the vowel in -oic acid. In the last example the alcohol end is carbon 1 even though the triple bond is nearer the other end.',
        'ආදේශක අකාරාදීව ලියන්න. අංක අතර කොමාද අංක හා වචන අතර කෙටි ඉරිද තබන්න. කාබොක්සිල් C ද දාමයට ගණින්න. -oic acid යෙදීමට පෙර ඇල්කේන නාමයේ අවසාන e අකුර ඉවත් කරන්න. අවසාන උදාහරණයේ ත්‍රිත්ව බන්ධනය අනෙක් කෙළවරට ළඟ වුවත් –OH ඇති කෙළවර පළමු කාබන් වේ.',
        'BrCH₂CH₂COCH₂CH₂CH₃ → 1-bromohexan-3-one • HOOC(CH₂)₄CH₃ → hexanoic acid • CH₂=CHCH=CHCH₃ → penta-1,3-diene • HC≡CCH=CHCH₂CH₃ → hex-3-en-1-yne • CH₃CH₂CH₂COOH → butanoic acid • CH₃C≡CCH₂CH₂OH → pent-3-yn-1-ol',
      ],
      [
        'Name an ester by the alkyl group on oxygen then the acid-derived alkanoate. Use N for substituents attached to amide nitrogen. For an enyne, minimise the set of multiple-bond locants. If the numbers tie, assign the lower number to the double bond. Write en before yne in both cases.',
        'එස්ටරය නම් කිරීමේදී O වෙත බැඳි ඇල්කිල් කාණ්ඩය මුලින්ද පසුව ඇල්කනොඒටයද ලියන්න. ඇමයිඩ N හි ආදේශකවලට N යොදන්න. ද්විත්ව හා ත්‍රිත්ව බන්ධන දෙකම ඇති විට ඒවාට ලැබෙන අංක කුලකය අවම කරන්න. දෙපසින්ම එකම අංක ලැබේ නම් ද්විත්ව බන්ධනයට කුඩා අංකය දෙන්න. අවස්ථා දෙකේදීම en කොටස yne ට පෙර ලියන්න.',
        'CH₃CH₂COOCH₂CH₃ → ethyl propanoate • CH₃CON(CH₃)₂ → N,N-dimethylethanamide • CH₃CH₂CH₂COOCH₃ → methyl butanoate • HOCH₂CH(C₆H₅)CH=C(Br)COOCH₂CH₃ → ethyl 2-bromo-5-hydroxy-4-phenylpent-2-enoate • CH₂=CHCH₂C≡CCH₃ → hex-1-en-4-yne • CH₃CH=CHCH₂C≡CH → hex-4-en-1-yne • CH₂=CHCH₂C≡CH → pent-1-en-4-yne • CH₃CH₂CONHCH₃ → N-methylpropanamide • CH₃CH₂CON(CH₃)₂ → N,N-dimethylpropanamide • CH₃CH₂CON(CH₃)CH₂CH₃ → N-ethyl-N-methylpropanamide',
      ],
      [
        'Practise naming halogenated chains and multiple bonds. Distinguish a one-carbon aldehyde from the corresponding acid by the OH group. In 5 the two carbon chains lie on opposite sides of C=C. In 9 number from the alcohol end. In 11 give the carbonyl carbon position 2 before locating the double bond.',
        'හේලජන සහ බහු බන්ධන සහිත දාම නම් කරන්න. එක් C ඇති ඇල්ඩිහයිඩය හා අම්ලය OH කාණ්ඩයෙන් වෙන්කරන්න. 5 හි කාබන් දාම දෙක C=C දෙපස පිහිටයි. 9 හි –OH කාණ්ඩයට ළඟ කෙළවරින් අංකනය කරන්න. 11 හි ද්විත්ව බන්ධනයේ ස්ථානය තීරණය කිරීමට පෙර කාබොනයිල් කාබන්ට අංක 2 දෙන්න.',
        '1. CH₃CH₂CHBrCH₂CH₂CH(CH₃)CH₃ → 5-bromo-2-methylheptane • 2. CH₃CHBrCBr₂CH₂CHClCH₃ → 2,3,3-tribromo-5-chlorohexane • 3. BrCH₂CBr₂CH₂CH₂Br → 1,2,2,4-tetrabromobutane • 4. CH₃CH=CHC(Br)(CH₃)CH₂Br → 4,5-dibromo-4-methylpent-2-ene • 5. CH₃CH₂CH=CHCH₂CH₂Cl → (E)-1-chlorohex-3-ene • 6. HC≡CCH(CH₃)CH₃ → 3-methylbut-1-yne • 7. HC≡C–C≡CH → buta-1,3-diyne • 8. CH₃CH(NH₂)CH₃ → propan-2-amine • 9. HC≡CCH₂CH(OH)CH₃ → pent-4-yn-2-ol • 10. HCHO → methanal • 11. CH₃COCH(CH₃)CH=CHCH₃ → 3-methylhex-4-en-2-one • 12. HCOOH → methanoic acid',
      ],
    ],
  },
  {
    title: ['Isomerism', 'සමාවයවිකතාව'],
    unit: 7,
    pages: [
      [
        'Isomers share a molecular formula. Structural isomers differ in connectivity. Chain isomers have different carbon skeletons. The longest continuous chain has five, four and three carbon atoms respectively. Count all five carbon atoms and twelve hydrogens in each formula. Rotating a structure on paper does not add another isomer.',
        'සමාවයවිකවල අණුක සූත්‍රය එකමය. ව්‍යුහ සමාවයවිකවල බැඳීම් රටාව වෙනස්ය. දාම සමාවයවිකවල කාබන් සැකිල්ල වෙනස්ය. දිගම අඛණ්ඩ දාමයේ පිළිවෙළින් කාබන් පරමාණු පහක්, හතරක් හා තුනක් ඇත. එක් එක් සූත්‍රයේ මුළු කාබන් පහ හා හයිඩ්‍රජන් දොළහ ගණන් කරන්න. ව්‍යුහය කඩදාසිය මත හරවා ඇඳීමෙන් නව සමාවයවිකයක් නොලැබේ.',
        'C₅H₁₂ • pentane, 2-methylbutane, 2,2-dimethylpropane • CH₃CH₂CH₂CH₂CH₃ • CH₃CH(CH₃)CH₂CH₃ • C(CH₃)₄',
      ],
      [
        'Position isomers move a group on the same skeleton. Functional isomers contain different functional groups. Compare propan-1-ol with propan-2-ol, then 2-bromophenol with 3-bromophenol. In each pair the position changes. Propanoic acid and methyl ethanoate instead give an acid and an ester with the same formula.',
        'පිහිටුම් සමාවයවිකවල එකම සැකිල්ලේ කාණ්ඩයේ ස්ථානය වෙනස්ය. ක්‍රියාකාරී සමාවයවිකවල කාණ්ඩ වර්ගය වෙනස්ය. ප්‍රොපන්-1-ඔල් හා ප්‍රොපන්-2-ඔල් ද ඉන්පසු 2-බ්‍රෝමොෆීනෝල් හා 3-බ්‍රෝමොෆීනෝල් ද සසඳන්න. සෑම යුගලයකම පිහිටීම වෙනස්ය. ප්‍රොපනොයික් අම්ලය හා මෙතිල් එතනොඒට් යනු එකම අණුක සූත්‍රය ඇති අම්ලයක් හා එස්ටරයකි.',
        'CH₃CH₂CH₂Br / CH₃CHBrCH₃ • C₂H₆O → ethanol / methoxymethane • C₃H₈O · CH₃CH₂CH₂OH / CH₃CH(OH)CH₃ • C₆H₅BrO · 2-bromophenol / 3-bromophenol • CH₃CH₂OH / CH₃OCH₃ • C₃H₆O₂ · CH₃CH₂COOH / CH₃COOCH₃',
      ],
      [
        'Stereoisomers have the same connectivity but differ in space. Restricted rotation at C=C gives cis and trans but-2-ene. The π bond requires parallel p orbitals. Twisting one end of the double bond would disrupt this overlap. Turning the entire cis structure over leaves the two methyl groups on the same side.',
        'අවකාශ සමාවයවිකවල බැඳීම් සමාන වුවත් අවකාශ පිහිටීම වෙනස්ය. C=C වටා භ්‍රමණය සීමිත නිසා බියුට්-2-ඊන් සිස් හා ට්‍රාන්ස් ආකාර දෙකක් ඇත. π බන්ධනයට සමාන්තර p කාක්ෂික අවශ්‍යය. ද්විත්ව බන්ධනයේ එක් කෙළවරක් හැරවූ විට එම අතිච්ඡාදනය බිඳේ. සම්පූර්ණ සිස් ව්‍යුහය පෙරළුවත් මෙතිල් කාණ්ඩ දෙක එකම පස පවතී.',
        'cis CH₃ groups together එකම පස • trans opposite විරුද්ධ පස • CH₃CH=CHCH₃ • cis-but-2-ene = (Z)-but-2-ene • trans-but-2-ene = (E)-but-2-ene',
      ],
      [
        'Each alkene carbon must have two different groups for geometrical isomerism. Maleic and fumaric acid are the cis and trans pair. The book gives the approximate melting temperatures of maleic and fumaric acids in that order. Two identical methyl groups on one alkene carbon rule out a geometrical pair even when the other carbon carries different groups.',
        'ජ්‍යාමිතික සමාවයවික සඳහා ද්විත්ව බන්ධනයේ එක් එක් C මත වෙනස් කාණ්ඩ දෙකක් තිබිය යුතුය. මැලෙයික් හා ෆියුමරික් අම්ල එවැනි යුගලයකි. පොතේ මැලෙයික් හා ෆියුමරික් අම්ලවල ආසන්න ද්‍රවාංක පිළිවෙළින් දක්වා ඇත. එක් ද්විත්ව බන්ධිත කාබන් පරමාණුවකට මෙතිල් කාණ්ඩ දෙකක් බැඳී ඇත්නම් අනෙක් කාබන්හි වෙනස් කාණ්ඩ තිබුණත් ජ්‍යාමිතික යුගලයක් නොලැබේ.',
        'HOOC–CH=CH–COOH • CH₂=CHCH₃ has no cis/trans • C(a)(b)=C(d)(e) · a ≠ b, d ≠ e • CH₃CH=C(CH₃)₂ • cis-butenedioic acid ≈ 135 °C • trans-butenedioic acid ≈ 287 °C',
      ],
      [
        'A tetrahedral carbon with four different substituents is a stereogenic centre. Lactic acid has two nonsuperimposable mirror images. Hold OH and H in fixed positions. Interchange CH₃ and COOH to obtain the other configuration. A mirror image that can be superimposed by rotating the whole object is identical to the original.',
        'වෙනස් කාණ්ඩ හතරක් බැඳුණු චතුස්තලීය C කිරාල මධ්‍යස්ථානයකි. ලැක්ටික් අම්ලයේ එකිනෙක මත සමපාත කළ නොහැකි දර්පණ ප්‍රතිබිම්බ දෙකකි. OH හා H පිහිටීම් නොවෙනස්ව තබා CH₃ හා COOH මාරු කළ විට අනෙක් වින්‍යාසය ලැබේ. මුළු වස්තුවම හරවා දර්පණ ප්‍රතිබිම්බය මුල් වස්තුව මත සම්පාත කළ හැකි නම් ඒ දෙක සමානය.',
        'CH₃–C*(H)(OH)–COOH • –OH · –H · –CH₃ · –COOH • 2-hydroxypropanoic acid',
      ],
      [
        'Enantiomers rotate plane-polarised light equally in opposite directions. An equimolar racemic mixture has zero net rotation. Compare pure enantiomers under the same conditions of concentration, path length, temperature and wavelength. In an achiral environment their melting and boiling points are equal. Butan-2-ol has H, OH, methyl and ethyl at C2.',
        'ප්‍රකාශ සමාවයවික තල ධ්‍රැවිත ආලෝකය සමාන කෝණවලින් විරුද්ධ දිශාවලට හරවයි. සමමවුල රැසීමික මිශ්‍රණයේ ශුද්ධ භ්‍රමණය ශූන්‍යය. සමාන සාන්ද්‍රණ, ආලෝක මාර්ග දිග, උෂ්ණත්ව හා තරංග ආයාම යටතේ ප්‍රතිබිම්බ සමාවයවික සසඳන්න. අකිරාල පරිසරයක ඒවායේ ද්‍රවාංක හා තාපාංක සමානය. බියුටන්-2-ඔල් හි දෙවන කාබන්ට H, OH, මෙතිල් හා එතිල් බැඳී ඇත.',
        '(+α + −α)/2 = 0° • CH₃C*(H)(OH)CH₂CH₃ • (+) : (−) = 1 : 1',
      ],
      [
        'Acidity rises as the conjugate base becomes more stable. Electron donation by methyl makes ethanoic acid weaker than methanoic acid. An electron-withdrawing substituent increases O–H polarisation and helps stabilise the anion left behind. An electron-releasing group has the opposite inductive effect.',
        'සංයුග්මක භෂ්මය ස්ථායී වනවිට ආම්ලිකතාව වැඩිවේ. මෙතිල් කාණ්ඩය ඉලෙක්ට්‍රෝන දෙන නිසා එතනොයික් අම්ලය මෙතනොයික් අම්ලයට වඩා දුබලය. ඉලෙක්ට්‍රෝන ආකර්ෂක ආදේශකයක් O–H බන්ධනයේ ධ්‍රැවණය වැඩි කර ප්‍රෝටෝනය පිට වූ පසු ඉතිරි වන ඇනායනය ස්ථායී කරයි. ඉලෙක්ට්‍රෝන දායක කාණ්ඩයක ප්‍රේරණ ආචරණය විරුද්ධය.',
        'HCOOH > CH₃COOH • HA + H₂O ⇌ H₃O⁺ + A⁻ • Ka = [H₃O⁺][A⁻]/[HA] • HCOOH + H₂O ⇌ HCOO⁻ + H₃O⁺ • CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺',
      ],
      [
        'Alkyl groups exert a positive inductive effect. Chlorine withdraws electrons and stabilises chloroacetate, lowering pKa. The tert-butyl group donates more strongly than methyl. The pKa difference shows that chloroethanoic acid has about 79 times the Ka of ethanoic acid.',
        'ඇල්කිල් කාණ්ඩ ධන ප්‍රේරණ ආචරණයක් දක්වයි. Cl ඉලෙක්ට්‍රෝන ඇද ක්ලෝරොඇසිටේටය ස්ථායී කර pKa අඩු කරයි. තෘතීයික බියුටයිල් කාණ්ඩය මෙතිල් කාණ්ඩයට වඩා ප්‍රබල ඉලෙක්ට්‍රෝන දායකයෙකි. pKa වෙනස අනුව ක්ලෝරොඑතනොයික් අම්ලයේ Ka අගය එතනොයික් අම්ලයේ අගය මෙන් 79 ගුණයක් පමණ වේ.',
        'CH₃COOH 4.76 • ClCH₂COOH 2.86 • CH₃COOH > (CH₃)₃CCOOH • ClCH₂COOH ⇌ ClCH₂COO⁻ + H⁺ • pKa = −log₁₀Ka • 10^(4.76 − 2.86) ≈ 79',
      ],
      [
        'The negative inductive effect increases with electronegativity and number of halogens but fades with distance from COOH. Compare 2-, 3- and 4-chlorobutanoic acid. Each contains one chlorine. Increasing the number of intervening σ bonds weakens its effect and raises pKa.',
        'හේලජන ගණන හා විද්‍යුත් ඍණතාව වැඩි වනවිට ඍණ ප්‍රේරණය වැඩිවේ. COOH වෙතින් ඈත් වනවිට එය අඩුවේ. 2-, 3- හා 4-ක්ලෝරොබියුටනොයික් අම්ල සසඳන්න. එකකට ක්ලෝරීන් පරමාණුව බැගින් ඇත. අතරමැදි σ බන්ධන ගණන වැඩි වෙද්දී ප්‍රේරණ බලපෑම අඩු වී pKa වැඩි වේ.',
        'CCl₃COOH > CHCl₂COOH > CH₂ClCOOH > CH₃COOH • FCH₂COOH > ClCH₂COOH • CH₃CH₂CHClCOOH > CH₃CHClCH₂COOH > ClCH₂CH₂CH₂COOH',
      ],
      [
        'Phenol is more acidic than an alcohol. Phenoxide delocalises negative charge onto ortho and para positions while alkoxide keeps charge on O. In the phenoxide resonance contributors, the negative charge can be shown on oxygen or on carbons 2, 4 and 6. The ethyl group in ethoxide donates electron density towards an already negative oxygen.',
        'ෆීනෝල ඇල්කොහොලවලට වඩා ආම්ලිකය. ෆීනොක්සයිඩයේ ඍණ ආරෝපණය ඕතෝ හා පැරා ස්ථානවලට විස්ථානගත වේ. ඇල්කොක්සයිඩයේ එය O මතය. ෆීනොක්සයිඩ් අනුනාද ව්‍යුහවල ඍණ ආරෝපණය ඔක්සිජන් හෝ 2, 4 හා 6 කාබන් මත දැක්විය හැකිය. එතොක්සයිඩ්හි එතිල් කාණ්ඩය දැනටමත් ඍණ වූ ඔක්සිජන් දෙසට ඉලෙක්ට්‍රෝන ඝනත්වය ලබා දෙයි.',
        'C₆H₅OH ⇌ C₆H₅O⁻ + H⁺ • CH₃CH₂OH + H₂O ⇌ CH₃CH₂O⁻ + H₃O⁺ • C₆H₅OH + H₂O ⇌ C₆H₅O⁻ + H₃O⁺',
      ],
      [
        'Nitro groups at ortho or para stabilise phenoxide by resonance and induction. At meta the effect is mainly inductive. With a para nitro group, a contributor bearing charge at C4 can transfer electron density further onto nitro oxygen. The analogous pathway is absent at C3.',
        'ඕතෝ හෝ පැරා නයිට්‍රෝ කාණ්ඩය අනුනාදය හා ප්‍රේරණයෙන් ෆීනොක්සයිඩය ස්ථායී කරයි. මෙටා හි ප්‍රධානව ප්‍රේරණය බලපායි. පැරා නයිට්‍රෝ කාණ්ඩයක් ඇති විට හතරවන කාබන්හි ආරෝපණය ඇති ව්‍යුහයෙන් තවදුරටත් නයිට්‍රෝ ඔක්සිජන් වෙත ඉලෙක්ට්‍රෝන ඝනත්වය පැතිරිය හැකිය. තුන්වන කාබන්හි එම මාර්ගය නැත.',
        'p-NO₂C₆H₄OH > m-NO₂C₆H₄OH > C₆H₅OH • O₂NC₆H₄OH + H₂O ⇌ O₂NC₆H₄O⁻ + H₃O⁺ • ortho = 2 · meta = 3 · para = 4',
      ],
      [
        'Carboxylate spreads charge equally over two oxygen atoms. This stabilises it more effectively than the nonequivalent resonance forms of phenoxide. In ethanoate the two C–O bonds have equal length and intermediate bond order. The resonance arrow connects two ways of representing one ion. The equilibrium arrow connects different chemical species.',
        'කාබොක්සිලේටයේ ආරෝපණය සමාන O දෙකක් මත පැතිරේ. එය ෆීනොක්සයිඩයේ අසමාන අනුනාද ව්‍යුහවලට වඩා ස්ථායී වේ. එතනොඒට් අයනයේ C–O බන්ධන දෙකම සමාන දිගකින් හා අතරමැදි බන්ධන ගණයකින් යුක්තය. අනුනාද ඊතලය එකම අයනයේ නිරූපණ දෙකක් යා කරයි. සමතුලිත ඊතලය වෙනස් රසායනික විශේෂ යා කරයි.',
        'RCOOH > C₆H₅OH > ROH • CH₃C(=O)O⁻ ↔ CH₃C(–O⁻)=O • CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺',
      ],
      [
        'Basicity measures proton acceptance. Higher electron density on nitrogen usually makes its lone pair more available. The lone pair forms a bond to H⁺. Alkali removes that proton from the ammonium salt to regenerate the free amine.',
        'භාෂ්මිකතාව යනු ප්‍රෝටෝනයක් භාරගැනීමේ හැකියාවයි. N මත ඉලෙක්ට්‍රෝන ඝනත්වය වැඩි විට එකසර යුගලය පහසුවෙන් ලබාදිය හැක. එකසර ඉලෙක්ට්‍රෝන යුගලය H⁺ සමග බන්ධනයක් සාදයි. ක්ෂාරයක් ඇමෝනියම් ලවණයෙන් එම ප්‍රෝටෝනය ඉවත් කළ විට නිදහස් ඇමීනය යළි ලැබේ.',
        'B + H₂O ⇌ BH⁺ + OH⁻ • CH₃NH₂ + H⁺ → CH₃NH₃⁺ • RNH₂ + H₃O⁺ ⇌ RNH₃⁺ + H₂O • RNH₃⁺ + OH⁻ → RNH₂ + H₂O • CH₃NH₂ + H₂O ⇌ CH₃NH₃⁺ + OH⁻ • C₆H₅NH₂ + H₃O⁺ ⇌ C₆H₅NH₃⁺ + H₂O • Kb = [BH⁺][OH⁻]/[B]',
      ],
      [
        'Alkyl groups increase amine basicity by induction. Steric crowding and hydration of the conjugate acid also affect the order in water. More alkyl groups increase donation through σ bonds. They can also obstruct approach to nitrogen. The number of N–H bonds available for hydration of these ions falls from three to two to one.',
        'ඇල්කිල් කාණ්ඩ ප්‍රේරණයෙන් ඇමීන භාෂ්මිකතාව වැඩි කරයි. ජලයේදී අවකාශ බාධාව හා සංයුග්මක අම්ලයේ සජලනයද බලපායි. ඇල්කිල් කාණ්ඩ වැඩි වූ විට σ බන්ධන ඔස්සේ ඉලෙක්ට්‍රෝන දානය වැඩි වේ. ඒවා නයිට්‍රජන් වෙත ළඟාවීමට අවකාශ බාධා ද ඇති කරයි. එම අයනවල සජලනය සඳහා ඇති N–H බන්ධන ගණන තුනේ සිට දෙකටත් එකටත් අඩු වේ.',
        'CH₃NH₂ > NH₃ • RNH₂ + H⁺ → RNH₃⁺ • R₂NH + H⁺ → R₂NH₂⁺ • R₃N + H⁺ → R₃NH⁺',
      ],
      [
        'In aniline the nitrogen lone pair overlaps with the aromatic π system. It is less available for protonation than in an alkylamine. Protonation uses the pair that stabilises neutral aniline by resonance. In the anilinium ion the nitrogen has four σ bonds and no remaining lone pair for conjugation.',
        'ඇනිලීන් N එකසර යුගලය ඇරෝමැටික π පද්ධතිය සමඟ අතිච්ඡාදනය වේ. එය ඇල්කිල්ඇමීනයක මෙන් පහසුවෙන් ප්‍රෝටෝන නොගනී. ප්‍රෝටෝනීකරණයේදී උදාසීන ඇනිලීන් අනුනාදයෙන් ස්ථායී කරන ඉලෙක්ට්‍රෝන යුගලය වැය වේ. ඇනිලීනියම් අයනයේ නයිට්‍රජන්ට σ බන්ධන හතරක් ඇති අතර සංයුග්මනයට එකසර යුගලයක් ඉතිරි නැත.',
        'RNH₂ > NH₃ > C₆H₅NH₂ • C₆H₅NH₂ + HCl → C₆H₅NH₃⁺ + Cl⁻ • CH₃CH₂NH₂ + HCl → CH₃CH₂NH₃⁺ + Cl⁻',
      ],
      [
        'Electron-withdrawing ring substituents lower aniline basicity. In an amide, delocalisation towards the carbonyl leaves nitrogen especially weakly basic. The para nitro group draws electron density through the aromatic system. In an amide, resonance gives the C–N bond partial double-bond character and restricts rotation.',
        'වළල්ලෙන් ඉලෙක්ට්‍රෝන ඇදගන්නා ආදේශක ඇනිලීන් භාෂ්මිකතාව අඩු කරයි. ඇමයිඩයේ කාබොනයිල් වෙත විස්ථානගත වීම නිසා N ඉතා දුබල භෂ්මයකි. පැරා නයිට්‍රෝ කාණ්ඩය ඇරෝමැටික පද්ධතිය හරහා ඉලෙක්ට්‍රෝන ඝනත්වය ආකර්ෂණය කරයි. ඇමයිඩයක අනුනාදය නිසා C–N බන්ධනයට අර්ධ ද්විත්ව බන්ධන ලක්ෂණ ලැබී භ්‍රමණය සීමා වේ.',
        'p-CH₃C₆H₄NH₂ > C₆H₅NH₂ > p-NO₂C₆H₄NH₂ • R–C(=O)–NH₂ ↔ R–C(–O⁻)=NH₂⁺ • p-O₂NC₆H₄NH₂ + H⁺ ⇌ p-O₂NC₆H₄NH₃⁺',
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
        'An Arrhenius acid increases H⁺ in water and a base increases OH⁻. A Lewis acid accepts an electron pair and a Lewis base donates it. In Brønsted–Lowry theory proton donors and acceptors form conjugate pairs differing by H⁺. Water accepts a proton from ethanoic acid but donates one to ammonia. This ability to play either role is amphiprotic behaviour.',
        'ආර්හීනියස් අම්ල ජලයේ H⁺ ද භෂ්ම OH⁻ ද වැඩි කරයි. ලුවිස් අම්ල ඉලෙක්ට්‍රෝන යුගලයක් පිළිගන්නා අතර භෂ්ම එය දෙයි. බ්‍රොන්ස්ටඩ්–ලෝරි අම්ල ප්‍රෝටෝන දායකය. භෂ්ම ප්‍රෝටෝන ප්‍රතිග්‍රාහකය. සංයුග්ම යුගලයක වෙනස H⁺ එකකි. ජලය එතනොයික් අම්ලයෙන් ප්‍රෝටෝනයක් ලබා ගනී. ඇමෝනියාවට ප්‍රෝටෝනයක් දෙයි. මෙසේ දෙයාකාරයෙන්ම ක්‍රියා කළ හැකි ද්‍රව්‍යයක් උභයප්‍රෝටික වේ.',
        'BF₃ + :NH₃ → F₃B←NH₃ • CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺ • NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ • HCl + H₂O → H₃O⁺ + Cl⁻ • HCl/Cl⁻ · H₃O⁺/H₂O • NH₄⁺/NH₃ · H₂O/OH⁻',
      ],
      [
        'Water undergoes self-ionisation. Its concentration is nearly constant at 1000/18 ≈ 55.6 mol dm⁻³, absorbed in the ionic product Kw. At 25 °C pure water has equal ion concentrations of 10⁻⁷ mol dm⁻³.',
        'ජලය ස්වයං අයනීකරණයට ලක්වේ. ජලයේ සාන්ද්‍රණය 1000/18 ≈ 55.6 mol dm⁻³ ලෙස නියත බැවින් එය ජලයේ අයනික ගුණිතය වන Kw තුළට ඇතුළත් කරයි. 25 °C දී සංශුද්ධ ජලයේ එක් එක් අයන සාන්ද්‍රණය 10⁻⁷ mol dm⁻³ වේ.',
        '2H₂O ⇌ H₃O⁺ + OH⁻ • Kw = [H₃O⁺][OH⁻] = 10⁻¹⁴ • pH = −log₁₀[H₃O⁺] • pOH = −log₁₀[OH⁻] • Kc = [H₃O⁺][OH⁻]/[H₂O]² • Kw = Kc[H₂O]² • x² = 10⁻¹⁴ ⇒ x = 10⁻⁷',
      ],
      [
        'A tenfold increase in hydronium lowers pH by one and raises pOH by one at fixed temperature. Compare the two concentrations to distinguish acidic, neutral and basic solutions. Neutral pH is 7 at 25 °C.',
        'නියත උෂ්ණත්වයේ දී හයිඩ්‍රෝනියම් සාන්ද්‍රණය දස ගුණයක් වූ විට pH එකකින් අඩුවී pOH එකකින් වැඩිවේ. H₃O⁺ වැඩි නම් ආම්ලිකය. OH⁻ වැඩි නම් භාෂ්මිකය. දෙක සමාන නම් උදාසීනය. 25 °C දී උදාසීන pH අගය 7 කි.',
        'pH + pOH = pKw • [H₃O⁺] = 10⁻ᵖᴴ • 25 °C → pKw = 14 • [H₃O⁺] = 10⁻³ ⇒ [OH⁻] = 10⁻¹¹ • pH = 3 · pOH = 11 • pH < ½pKw ⇒ acidic • pH > ½pKw ⇒ basic',
      ],
      [
        'Ionisation of water is endothermic. Heating increases Kw and both ion concentrations equally in pure water. Neutral pH therefore falls as temperature rises. A pH below 7 can represent neutral hot water.',
        'ජලයේ අයනීකරණය තාප අවශෝෂකය. රත් කිරීමෙන් Kw වැඩිවී පිරිසිදු ජලයේ අයන දෙවර්ගයේම සාන්ද්‍රණ සමානව වැඩිවේ. එනිසා උදාසීන pH අගය අඩුවේ. උණු ජලය pH 7 ට අඩු වුවත් උදාසීන විය හැකිය.',
        '[H₃O⁺] = [OH⁻] = √Kw • pH = ½pKw • 0 °C ≈ 7.48 • 25 °C ≈ 7.00 • 50 °C ≈ 6.63 • 0 °C · Kw ≈ 1.1 × 10⁻¹⁵ • 50 °C · Kw ≈ 5.5 × 10⁻¹⁴ • pKw = −log₁₀Kw',
      ],
      [
        'Strong acids and bases ionise essentially completely. Count the ions per formula unit. Weak acids such as ethanoic acid establish an equilibrium. A larger Ka or smaller pKa indicates a stronger acid.',
        'ප්‍රබල අම්ල හා භෂ්ම සම්පූර්ණයෙන් පාහේ අයනීකරණය වේ. සූත්‍ර ඒකකයකින් ලැබෙන අයන ගණන සලකන්න. එතනොයික් අම්ලය වැනි දුබල අම්ල සමතුලිතතාවක් ඇති කරයි. Ka වැඩි හෝ pKa අඩු විට අම්ලය ප්‍රබල වේ.',
        'Ba(OH)₂ → Ba²⁺ + 2OH⁻ • Ka = [H₃O⁺][CH₃COO⁻]/[CH₃COOH] • pKa = −log₁₀Ka • pH = pKa + log₁₀([A⁻]/[HA]) • [OH⁻] = 2c(Ba(OH)₂) • HA + H₂O ⇌ H₃O⁺ + A⁻ • Ka = cα²/(1 − α) • α ≪ 1 ⇒ [H₃O⁺] ≈ √(Kac)',
      ],
      [
        'Ammonia is a weak base. Multiply its base dissociation expression by the acid dissociation expression for ammonium. Cancelling the conjugate pair leaves the ionic product of water. A stronger base has a weaker conjugate acid.',
        'ඇමෝනියා දුබල භෂ්මයකි. එහි භෂ්ම විඝටන ප්‍රකාශනය ඇමෝනියම් අයනයේ අම්ල විඝටන ප්‍රකාශනයෙන් ගුණ කර සංයුග්ම යුගලය කපා හැරිය විට ජලයේ අයනික ගුණිතය ලැබේ. භෂ්මය ප්‍රබල වන විට එහි සංයුග්ම අම්ලය දුබල වේ.',
        'Kb = [NH₄⁺][OH⁻]/[NH₃] • Ka = [NH₃][H₃O⁺]/[NH₄⁺] • KaKb = Kw • pKa + pKb = pKw • NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ • NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ • (1.8 × 10⁻⁵)Ka = 10⁻¹⁴ • pKb ≈ 4.74',
      ],
      [
        'Classify salts by the strengths of their parent acid and base. Neither Na⁺ nor Cl⁻ hydrolyses appreciably, so a sodium chloride solution stays neutral. The same reasoning applies to potassium nitrate.',
        'ලවණයක් සෑදූ අම්ලයේ හා භෂ්මයේ ප්‍රබලතාව අනුව ජල විච්ඡේදනය විමසන්න. Na⁺ හා Cl⁻ සැලකිය යුතු ලෙස ජල විච්ඡේදනය නොවන නිසා සෝඩියම් ක්ලෝරයිඩ් ද්‍රාවණය උදාසීනය. පොටෑසියම් නයිට්‍රේට් සඳහා ද එසේය.',
        'NaCl → Na⁺ + Cl⁻ • HCl + NaOH → NaCl + H₂O • [H₃O⁺] = [OH⁻] • KOH + HNO₃ → KNO₃ + H₂O • KNO₃ → K⁺ + NO₃⁻ • H₃O⁺ + OH⁻ → 2H₂O',
      ],
      [
        'Ammonium chloride is a salt of a weak base and a strong acid. Chloride is a spectator. Ammonium donates a proton to water, so hydronium exceeds hydroxide. Find Ka from the Kb of ammonia.',
        'ඇමෝනියම් ක්ලෝරයිඩ් දුබල භෂ්මයක හා ප්‍රබල අම්ලයක ලවණයකි. ක්ලෝරයිඩ් අයනය සහභාගී නොවේ. ඇමෝනියම් ජලයට ප්‍රෝටෝනයක් දෙන නිසා හයිඩ්‍රෝනියම් වැඩිය. ඇමෝනියාහි Kb යොදා Ka සොයන්න.',
        'NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ • Ka = 10⁻¹⁴/(1.8 × 10⁻⁵) ≈ 5.6 × 10⁻¹⁰ • NH₄Cl → NH₄⁺ + Cl⁻ • Ka(NH₄⁺) = Kw/Kb(NH₃) • pKa ≈ 9.26',
      ],
      [
        'In 0.05 mol dm⁻³ ammonium chloride, set x equal to the hydronium formed. As x is small, replace 0.05 − x by 0.05 and check the percentage hydrolysed. Conversely, ethanoate from sodium ethanoate accepts a proton from water.',
        '0.05 mol dm⁻³ ඇමෝනියම් ක්ලෝරයිඩ් ද්‍රාවණයේ සෑදෙන හයිඩ්‍රෝනියම් සාන්ද්‍රණය x ලෙස ගන්න. x කුඩා නිසා 0.05 − x වෙනුවට 0.05 ගෙන ජල විච්ඡේදන ප්‍රතිශතය පරීක්ෂා කරන්න. සෝඩියම් එතනෝඒට්හි එතනෝඒට් අයනය ජලයෙන් ප්‍රෝටෝනයක් ලබාගනී.',
        'Ka = x²/(0.05 − x) • x ≈ 5.29 × 10⁻⁶ mol dm⁻³ • pH ≈ 5.276 • 100x/0.05 ≈ 0.0106% • [NH₄⁺] = 0.05 − x • [NH₃] = [H₃O⁺] = x • x² ≈ 0.05 × 5.6 × 10⁻¹⁰ = 2.8 × 10⁻¹¹',
      ],
      [
        'For 0.05 mol dm⁻³ sodium ethanoate, calculate Kb from Ka of ethanoic acid. The hydrolysis gives equal amounts of ethanoic acid and hydroxide. Calculate pOH first and subtract it from 14 at 25 °C.',
        '0.05 mol dm⁻³ සෝඩියම් එතනෝඒට් සඳහා එතනොයික් අම්ලයේ Ka මගින් Kb ගණනය කරන්න. ජල විච්ඡේදනයෙන් එතනොයික් අම්ලය හා හයිඩ්‍රොක්සයිඩ් සමාන ප්‍රමාණ ලැබේ. පළමුව pOH සොයා 25 °C දී 14 න් අඩු කරන්න.',
        'CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ • [OH⁻] ≈ √(0.05 × 5.6 × 10⁻¹⁰) = 5.29 × 10⁻⁶ • pOH ≈ 5.276 • pH ≈ 8.724 • CH₃COONa → CH₃COO⁻ + Na⁺ • Kb = Kw/Ka • Kb = x²/(0.05 − x) • [H₃O⁺] ≈ 1.89 × 10⁻⁹ mol dm⁻³',
      ],
      [
        'Both ions of ammonium ethanoate hydrolyse. Compare the Ka of the parent weak acid and Kb of the parent weak base. Equal values give neutrality, larger Ka gives acidity and larger Kb gives basicity.',
        'ඇමෝනියම් එතනෝඒට්හි අයන දෙකම ජල විච්ඡේදනය වේ. මව් දුබල අම්ලයේ Ka හා මව් දුබල භෂ්මයේ Kb සසඳන්න. අගයන් සමාන නම් උදාසීනය. Ka වැඩි නම් ආම්ලිකය. Kb වැඩි නම් භාෂ්මිකය.',
        'CH₃COONH₄ → CH₃COO⁻ + NH₄⁺ • NH₄⁺ + CH₃COO⁻ ⇌ NH₃ + CH₃COOH • Ka(NH₄⁺) = Kw/Kb(NH₃) • Kb(CH₃COO⁻) = Kw/Ka(CH₃COOH) • Ka(CH₃COOH) ≈ Kb(NH₃) ⇒ pH ≈ 7',
      ],
      [
        'Apply both proton-transfer equilibria to ammonium methanoate. Methanoic acid has a larger Ka than the Kb of ammonia, so NH₄⁺ acidifies water more strongly than methanoate makes it basic.',
        'ඇමෝනියම් මෙතනෝඒට් සඳහා ප්‍රෝටෝන හුවමාරු සමතුලිතතා දෙකම සලකන්න. මෙතනොයික් අම්ලයේ Ka ඇමෝනියාහි Kb ට වඩා විශාලය. එනිසා මෙතනෝඒට්හි භාෂ්මික බලපෑමට වඩා ඇමෝනියම්හි ආම්ලික බලපෑම වැඩිය.',
        'HCOO⁻ + H₂O ⇌ HCOOH + OH⁻ • NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺ • pH ≈ ½(pKw + pKa − pKb) • HCOONH₄ → HCOO⁻ + NH₄⁺ • Ka(HCOOH) ≈ 1.8 × 10⁻⁴ • Kb(NH₃) ≈ 1.8 × 10⁻⁵ • pH ≈ (14 + 3.74 − 4.74)/2 = 6.50',
      ],
      [
        'A buffer limits pH changes on adding a little strong acid or base. In an ethanoic acid and sodium ethanoate buffer, the common ethanoate ion suppresses dissociation. Added H⁺ is consumed by ethanoate and OH⁻ by the acid.',
        'ස්වාරක්ෂක ද්‍රාවණයකට ප්‍රබල අම්ල හෝ භෂ්ම ස්වල්පයක් එක් කළත් pH වෙනස සුළුය. එතනොයික් අම්ලය හා සෝඩියම් එතනෝඒට් මිශ්‍රණයේ පොදු එතනෝඒට් අයනය විඝටනය අඩු කරයි. එකතු කළ H⁺ එතනෝඒට් මගින් ද OH⁻ අම්ලය මගින් ද ඉවත් වේ.',
        'CH₃COO⁻ + H₃O⁺ → CH₃COOH + H₂O • CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O • CH₃COONa → CH₃COO⁻ + Na⁺ • CH₃COOH ⇌ CH₃COO⁻ + H⁺ • [H⁺] = Ka[CH₃COOH]/[CH₃COO⁻]',
      ],
      [
        'Rearrange the acid equilibrium to obtain the Henderson–Hasselbalch expression. Use concentrations or moles in the same final volume. After adding strong acid, subtract its moles from the salt and add them to the acid before taking the ratio. The ratios require both components to remain. Equal dilution leaves the ratio nearly unchanged but lowers the amount of acid or base the buffer can neutralise per unit volume.',
        'අම්ල සමතුලිතතාව නැවත සකසා හෙන්ඩර්සන්–හැසල්බාල්ක් සම්බන්ධය ලියන්න. එකම අවසන් පරිමාවේ සාන්ද්‍රණ හෝ මවුල භාවිත කළ හැකිය. ප්‍රබල අම්ල එකතු කළ පසු අනුපාතය ගැනීමට පෙර එහි මවුල ලවණයෙන් අඩු කර අම්ලයට එකතු කරන්න. අනුපාත භාවිතයට සංරචක දෙකම ඉතිරි විය යුතුය. සමාන තනුක කිරීමෙන් අනුපාතය ආසන්නව නොවෙනස් වුවද ඒකක පරිමාවකට උදාසීන කළ හැකි අම්ල හෝ භෂ්ම ප්‍රමාණය අඩු වේ.',
        'pH = pKa + log₁₀(n(CH₃COO⁻)/n(CH₃COOH)) • n(A⁻) = n(HA) ⇒ pH = pKa • n₀(HA) = a · n₀(A⁻) = b • +x mol H⁺ ⇒ pH = pKa + log₁₀[(b − x)/(a + x)] • +x mol OH⁻ ⇒ pH = pKa + log₁₀[(b + x)/(a − x)]',
      ],
      [
        'In a basic buffer of ammonia and ammonium chloride, ammonia removes added acid and ammonium removes added hydroxide. The common NH₄⁺ ion suppresses ammonia ionisation. Calculate pOH from the salt to base ratio.',
        'ඇමෝනියා හා ඇමෝනියම් ක්ලෝරයිඩ් භාෂ්මික ස්වාරක්ෂකයේ ඇමෝනියා එකතු කළ අම්ලය ද ඇමෝනියම් එකතු කළ හයිඩ්‍රොක්සයිඩ් ද ඉවත් කරයි. පොදු NH₄⁺ අයනය ඇමෝනියා අයනීකරණය අඩු කරයි. ලවණය හා භෂ්මය අතර අනුපාතයෙන් pOH සොයන්න.',
        'NH₃ + H₃O⁺ → NH₄⁺ + H₂O • NH₄⁺ + OH⁻ → NH₃ + H₂O • pOH = pKb + log₁₀([NH₄⁺]/[NH₃]) • [OH⁻] = Kb[NH₃]/[NH₄⁺] • n(NH₄⁺) = n(NH₃) ⇒ pOH ≈ 4.74 ⇒ pH ≈ 9.26',
      ],
      [
        'Blood is buffered near pH 7.4 by carbonic acid and hydrogencarbonate. Dissolved carbon dioxide supplies carbonic acid. Hydrogencarbonate takes up extra H⁺, while carbonic acid neutralises added base. Buffer capacity is finite.',
        'රුධිරයේ කාබොනික් අම්ලය හා හයිඩ්‍රජන්කාබනේට් pH අගය 7.4 ආසන්නයේ ස්ථාවර කරයි. දියවූ කාබන් ඩයොක්සයිඩ් කාබොනික් අම්ලය සපයයි. හයිඩ්‍රජන්කාබනේට් අතිරේක H⁺ භාරගනී. අම්ලය එකතු වූ භෂ්ම උදාසීන කරයි. ස්වාරක්ෂක ධාරිතාව සීමිතය.',
        'CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ • H₂CO₃ + OH⁻ → HCO₃⁻ + H₂O • NaHCO₃ → Na⁺ + HCO₃⁻ • KHCO₃ → K⁺ + HCO₃⁻ • HCO₃⁻ + H₃O⁺ → H₂CO₃ + H₂O • H₂CO₃ ⇌ H₂O + CO₂',
      ],
      [
        'A weak acid indicator has differently coloured molecular and ionic forms. In acid, H⁺ shifts the equilibrium towards HIn. The acid colour predominates when HIn is at least ten times as concentrated as In⁻.',
        'දුබල අම්ල දර්ශකයක අණුක හා අයනික ආකාරවල වර්ණ වෙනස්ය. ආම්ලික මාධ්‍යයේ H⁺ නිසා සමතුලිතතාව HIn දෙසට යයි. HIn සාන්ද්‍රණය In⁻ මෙන් දස ගුණයක් හෝ වැඩි නම් අම්ල වර්ණය ප්‍රමුඛ වේ.',
        'HIn ⇌ H⁺ + In⁻ • KIn = [H⁺][In⁻]/[HIn] • pH ≤ pKIn − 1 • [HIn]/[In⁻] ≥ 10 • [H⁺] = KIn[HIn]/[In⁻] ≥ 10KIn',
      ],
      [
        'Base removes H⁺ so the In⁻ colour dominates above pKIn + 1. At equal concentrations the two colours blend. An indicator changes colour across a range of about two pH units.',
        'භෂ්මය H⁺ ඉවත් කරන නිසා pKIn + 1 ඉක්මවූ විට In⁻ වර්ණය ප්‍රමුඛ වේ. සාන්ද්‍රණ සමාන විට වර්ණ මිශ්‍රව පෙනේ. දර්ශකයේ වර්ණ විපර්යාස පරාසය pH ඒකක දෙකක් පමණ වේ.',
        'pH = pKIn + log₁₀([In⁻]/[HIn]) • 1:10 → 1:1 → 10:1 • pKIn − 1 → pKIn → pKIn + 1 • [In⁻]/[HIn] ≥ 10 ⇒ [H⁺] ≤ KIn/10 • [HIn] = [In⁻] ⇒ pH = pKIn',
      ],
      [
        'Titrate 25.0 cm³ of 0.100 mol dm⁻³ HCl with NaOH of equal concentration. At 24.5 cm³, 0.05 mmol H⁺ remains in 49.5 cm³. At 25.5 cm³, 0.05 mmol OH⁻ remains in 50.5 cm³. Divide excess moles by total volume.',
        '0.100 mol dm⁻³ HCl 25.0 cm³ සමාන සාන්ද්‍රණයේ NaOH සමග අනුමාපනය කරන්න. 24.5 cm³ දී 49.5 cm³ තුළ H⁺ 0.05 mmol ඉතිරිය. 25.5 cm³ දී 50.5 cm³ තුළ OH⁻ 0.05 mmol ඉතිරිය. අතිරික්ත මවුල මුළු පරිමාවෙන් බෙදන්න.',
        'HCl + NaOH → NaCl + H₂O • pH ≈ 3.00 • pOH ≈ 3.00 • n(HCl) = 0.100 × 25.0 = 2.50 mmol • n(NaOH) = 0.100 × 24.5 = 2.45 mmol • [H⁺] = (2.50 − 2.45)/49.5 = 1.01 × 10⁻³ mol dm⁻³ • [OH⁻] = (2.55 − 2.50)/50.5 = 9.90 × 10⁻⁴ mol dm⁻³ • pH ≈ 14 − 3.00 = 11.00',
      ],
      [
        'At the strong acid–strong base equivalence point, 25 cm³ NaOH exactly neutralises 25 cm³ HCl. The curve passes through pH 7 at 25 °C and rises from about 3 to 11 in only 1 cm³. Several indicator intervals fit this steep section. At equivalence the reacting amounts have the exact stoichiometric ratio. The endpoint is the colour change seen experimentally. Select an indicator that makes the volume difference small.',
        'ප්‍රබල අම්ල හා ප්‍රබල භෂ්ම තුල්‍යතා ලක්ෂ්‍යයේදී NaOH 25 cm³ මගින් HCl 25 cm³ හරියටම උදාසීන වේ. 25 °C දී වක්‍රය pH 7 හරහා යයි. 1 cm³ තුළ pH 3 සිට 11 දක්වා ඉහළ යන බැවින් දර්ශක කිහිපයක් සුදුසුය. සමතුල්‍ය ලක්ෂ්‍යයේදී ප්‍රතික්‍රියා කරන ප්‍රමාණ නිවැරදි ස්ටොයිකියෝමිතික අනුපාතයේ පවතී. අන්ත ලක්ෂ්‍යය පරීක්ෂණයේදී දකින වර්ණ වෙනසයි. මේ දෙක අතර පරිමා වෙනස කුඩා වන දර්ශකයක් තෝරන්න.',
        'Methyl orange 3.1–4.4 • Bromothymol blue 6.0–7.6 • Phenolphthalein 8.3–10 • V(NaOH) · 0, 24.5, 25.0, 25.5 cm³ • pH · 1, 3, 7, 11',
      ],
      [
        'Adding HCl to NaOH gives a falling curve with the same equivalence pH. Replacing NaOH by aqueous ammonia produces ammonium chloride at equivalence. Equal 25 cm³ portions of 0.10 mol dm⁻³ solutions yield 2.5 mmol salt in 50 cm³.',
        'NaOH වෙත HCl එකතු කළ විට එම තුල්‍යතා pH අගයම ඇති පහළ යන වක්‍රයක් ලැබේ. NaOH වෙනුවට ජලීය ඇමෝනියා යෙදූ විට තුල්‍යතාවේදී ඇමෝනියම් ක්ලෝරයිඩ් සෑදේ. 0.10 mol dm⁻³ ද්‍රාවණ දෙකෙන් 25 cm³ බැගින් ගත් විට 50 cm³ තුළ ලවණය 2.5 mmol ඇත.',
        'NH₃ + HCl → NH₄Cl • [NH₄⁺] ≈ 0.050 mol dm⁻³ • n(NH₃) = n(HCl) = 0.10 × 0.025 = 0.0025 mol • [NH₄⁺] = 0.0025/(0.025 + 0.025) = 0.050 mol dm⁻³',
      ],
      [
        'At equivalence of HCl and ammonia, NH₄⁺ undergoes acidic hydrolysis. Set the equilibrium concentrations of NH₃ and H₃O⁺ equal to x. Solve using the conjugate acid constant. Equivalence is acidic even though all HCl has reacted.',
        'HCl හා ඇමෝනියා තුල්‍යතාවේදී NH₄⁺ ආම්ලික ජල විච්ඡේදනයට ලක්වේ. NH₃ හා H₃O⁺ සමතුලිත සාන්ද්‍රණ x ලෙස ගන්න. සංයුග්ම අම්ල නියතය යොදා විසඳන්න. සියලු HCl ප්‍රතික්‍රියා කළත් තුල්‍යතාව ආම්ලිකය.',
        'Ka = Kw/Kb ≈ 5.6 × 10⁻¹⁰ = x²/(0.050 − x) • x ≈ 5.29 × 10⁻⁶ • pH ≈ 5.28 • [NH₄⁺] = 0.050 − x • x² ≈ 2.8 × 10⁻¹¹ • pH = −log₁₀(5.29 × 10⁻⁶) ≈ 5.28',
      ],
      [
        'When ammonia is added to strong acid, the rapid pH change is roughly 3–7. Methyl red or methyl orange can signal the endpoint. Beyond equivalence the mixture contains ammonia and ammonium ions, forming a buffer.',
        'ප්‍රබල අම්ලයට ඇමෝනියා එක් කරන විට ශීඝ්‍ර pH වෙනස ආසන්නව 3–7 අතරය. මෙතිල් රතු හෝ මෙතිල් ඔරේන්ජ් මගින් අන්ත ලක්ෂ්‍යය දැක්විය හැකිය. තුල්‍යතාව ඉක්මවූ පසු ඇමෝනියා හා ඇමෝනියම් අයන ස්වාරක්ෂකයක් සාදයි.',
        'Methyl red 4.4–6.2 • NH₃/NH₄⁺ • pOH = pKb + log₁₀([NH₄⁺]/[NH₃]) • V(NH₃) > 25 cm³ ⇒ n(NH₃) = 0.100(V − 25) mmol • n(NH₄⁺) = 2.50 mmol • pOH ≈ 4.74 + log₁₀[25/(V − 25)]',
      ],
      [
        'In the reverse titration start with 0.10 mol dm⁻³ ammonia. Estimate hydroxide from Kb. Added HCl first forms a buffer, then an acidic equivalence solution. Excess strong acid controls the final falling part of the curve.',
        'ප්‍රතිවිරුද්ධ අනුමාපනයේදී 0.10 mol dm⁻³ ඇමෝනියාහි හයිඩ්‍රොක්සයිඩ් සාන්ද්‍රණය Kb මගින් සොයන්න. HCl එක් කරන විට පළමුව ස්වාරක්ෂකයක් ද පසුව ආම්ලික තුල්‍යතා ද්‍රාවණයක් ද ලැබේ. අවසාන කොටස අතිරික්ත අම්ලය මත රඳා පවතී.',
        '[OH⁻] ≈ √(1.8 × 10⁻⁵ × 0.10) = 1.34 × 10⁻³ • pOH ≈ 2.87 • pH ≈ 11.13 • 12.5 cm³ HCl · [NH₃] = [NH₄⁺] ⇒ pH ≈ 9.26 • 25.0 cm³ HCl · pH ≈ 5.28 • 25.5 cm³ HCl · pH ≈ 3',
      ],
      [
        'For 25 cm³ of 0.10 mol dm⁻³ ethanoic acid before adding NaOH, let α be the fraction ionised. Both hydrogen and ethanoate concentrations are 0.10α. The small value of Ka allows the approximation 1 − α ≈ 1.',
        'NaOH එක් කිරීමට පෙර 0.10 mol dm⁻³ එතනොයික් අම්ලය 25 cm³ සඳහා අයනීකරණ භාගය α ලෙස ගන්න. හයිඩ්‍රජන් හා එතනෝඒට් සාන්ද්‍රණ දෙකම 0.10α වේ. Ka කුඩා නිසා 1 − α ≈ 1 ගත හැකිය.',
        'Ka = 0.10α²/(1 − α) = 1.8 × 10⁻⁵ • [H⁺] ≈ 1.34 × 10⁻³ • pH ≈ 2.87 • α ≈ √(1.8 × 10⁻⁵/0.10) = 0.0134 • 100α ≈ 1.34% • pH ≈ −log₁₀(0.10 × 0.0134) • 12.5 cm³ NaOH ⇒ pH = pKa ≈ 4.74',
      ],
      [
        'At equivalence, 2.5 mmol ethanoic acid reacts with 2.5 mmol NaOH to form sodium ethanoate in 50 cm³. Hydrolysis of the ethanoate ion releases hydroxide. Use Kw/Ka for its base constant.',
        'තුල්‍යතාවේදී එතනොයික් අම්ලය 2.5 mmol හා NaOH 2.5 mmol ප්‍රතික්‍රියා කර 50 cm³ තුළ සෝඩියම් එතනෝඒට් සාදයි. එතනෝඒට් ජල විච්ඡේදනයෙන් හයිඩ්‍රොක්සයිඩ් ලැබේ. භෂ්ම නියතය සඳහා Kw/Ka ගන්න.',
        'CH₃COOH + NaOH → CH₃COONa + H₂O • c = 0.0025/0.050 = 0.050 mol dm⁻³ • Kb ≈ 5.6 × 10⁻¹⁰ • CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻ • [CH₃COOH] = [OH⁻] = x • Kb = x²/(0.050 − x)',
      ],
      [
        'The ethanoate solution at equivalence has pH about 8.72. The steep section of the weak acid–strong base curve spans roughly pH 7–10. Phenolphthalein changes from colourless to pink in this region.',
        'තුල්‍යතාවේදී එතනෝඒට් ද්‍රාවණයේ pH අගය 8.72 පමණ වේ. දුබල අම්ල හා ප්‍රබල භෂ්ම වක්‍රයේ ශීඝ්‍ර වෙනස pH 7–10 අතරය. ෆීනෝල්ෆ්තැලීන් මෙහි අවර්ණ සිට රෝස පැහැයට හැරේ.',
        '[OH⁻] ≈ √(0.050 × 5.6 × 10⁻¹⁰) • pOH ≈ 5.28 • pH ≈ 8.72 • x² ≈ 2.8 × 10⁻¹¹ • x ≈ 5.29 × 10⁻⁶ mol dm⁻³ • pH = 14 − 5.28 = 8.72',
      ],
      [
        'Adding ethanoic acid to NaOH reverses the curve. Past equivalence the remaining acid and its salt form a buffer. For equal amounts of ethanoic acid and ammonia the salt is ammonium ethanoate and the parent Ka and Kb are similar.',
        'NaOH වෙත එතනොයික් අම්ලය එක් කළ විට වක්‍රය පහළ යයි. තුල්‍යතාවෙන් පසු අතිරික්ත අම්ලය හා එහි ලවණය ස්වාරක්ෂකයක් සාදයි. එතනොයික් අම්ලය හා ඇමෝනියා සම මවුල ගත් විට මව් Ka හා Kb ආසන්නව සමාන බැවින් ඇමෝනියම් එතනෝඒට් ද්‍රාවණය උදාසීනයට ආසන්නය.',
        'CH₃COOH + NH₃ ⇌ CH₃COO⁻ + NH₄⁺ • Ka ≈ Kb ≈ 1.8 × 10⁻⁵ • CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O • 0.10 M NaOH · pH ≈ 13 • 25.0 cm³ CH₃COOH · pH ≈ 8.72 • 50.0 cm³ CH₃COOH · pH ≈ 4.74',
      ],
      [
        'Weak acid–weak base titration has a gradual pH change even near equivalence. A visual indicator gives an uncertain endpoint. For strong acid with strong base the jump is broad, with weak base it lies lower, and for weak acid with strong base it lies higher. The listed ranges describe the steep sections of these example curves. For the weak acid with weak base, use a pH meter to follow the much smaller change.',
        'දුබල අම්ල හා දුබල භෂ්ම අනුමාපනයේ තුල්‍යතාව අසල පවා pH වෙනස ක්‍රමිකය. වර්ණ දර්ශකයකින් නිශ්චිත අන්ත ලක්ෂ්‍යයක් නොලැබේ. ප්‍රබල දෙකක pH පරාසය පුළුල්ය. දුබල භෂ්මයක් ගත් විට පරාසය පහළට ද දුබල අම්ලයක් ගත් විට ඉහළට ද යයි. දක්වා ඇති පරාස මේ උදාහරණ වක්‍රවල තියුණු වෙනස්වීම් ඇති කොටස්ය. දුබල අම්ලය හා දුබල භෂ්මය සඳහා කුඩා වෙනස මැනීමට pH මීටරයක් යොදාගන්න.',
        'HCl/NaOH ≈ 7 • HCl/NH₃ ≈ 5.3 • CH₃COOH/NaOH ≈ 8.7 • CH₃COOH/NH₃ ≈ 7 • HCl + NaOH · 3–11 • HCl + NH₃ · 3–7 • CH₃COOH + NaOH · 7–10',
      ],
      [
        'Diluting both titration solutions equally reduces the vertical pH jump while preserving their equivalence volume ratio. Choose an indicator whose transition lies inside this rapid change. Consider the acid and base strengths, concentrations and equivalence pH. Compare readings half a cubic centimetre either side of the 25 cm³ equivalence volume. Each tenfold dilution moves the two extreme readings roughly one pH unit closer to neutral.',
        'අනුමාපන ද්‍රාවණ දෙකම සමානව තනුක කළ විට තුල්‍යතා පරිමා අනුපාතය එලෙසම තිබුණත් සිරස් pH වෙනස කුඩා වේ. අම්ල හා භෂ්ම ප්‍රබලතාව, සාන්ද්‍රණ සහ තුල්‍යතා pH සලකා ශීඝ්‍ර වෙනස තුළ වර්ණය මාරුවන දර්ශකයක් තෝරන්න. සමතුල්‍ය පරිමාව වූ ඝන සෙන්ටිමීටර 25ට දෙපසින් ඝන සෙන්ටිමීටර භාගය බැගින් වෙනස් වූ විට පාඨාංක සසඳන්න. දස ගුණයක් තනුක කළ විට දෙපස අගයන් උදාසීන අගයට pH ඒකකය බැගින් ළං වේ.',
        '0.1 → 0.01 → 0.001 mol dm⁻³ • HCl + NaOH → NaCl + H₂O • cₐVₐ = cᵦVᵦ • 0.100 M · pH ≈ 3–11 • 0.010 M · pH ≈ 4–10 • 0.001 M · pH ≈ 5–9',
      ],
    ],
  },
  {
    title: ['Solubility product · Ksp', 'ද්‍රාව්‍යතා ගුණිතය'],
    unit: 12,
    pages: [
      [
        'Electrical conductivity in melts and aqueous solutions indicates mobile ions. Ionic solids have fixed ions. Strong electrolytes dissociate extensively, weak electrolytes only partly. Strong acid–base pairs share the same net neutralisation reaction and similar enthalpy. Molten sodium chloride conducts. Pure carbon tetrachloride lacks mobile ions. In the aqueous HCl and NaOH reaction, Na⁺ and Cl⁻ remain spectator ions.',
        'විලීන තත්ත්වයේ හා ජලීය ද්‍රාවණවල විද්‍යුත් සන්නායකතාව චලනය විය හැකි අයන පවතින බව පෙන්වයි. ඝන අයනික දැලිසක අයන ස්ථිරය. ප්‍රබල විද්‍යුත් විච්ඡේද්‍ය බොහෝ දුරටත් දුබල ඒවා අර්ධවත් විඝටනය වේ. ප්‍රබල අම්ල හා භෂ්මවල ශුද්ධ උදාසීනකරණ ප්‍රතික්‍රියාව එකමය. ද්‍රව සෝඩියම් ක්ලෝරයිඩ් විදුලිය සන්නයනය කරයි. සංශුද්ධ කාබන් ටෙට්‍රාක්ලෝරයිඩ්වල චලනය වන අයන නැත. ජලීය HCl හා NaOH ප්‍රතික්‍රියාවේදී Na⁺ හා Cl⁻ ප්‍රේක්ෂක අයන වේ.',
        'H⁺(aq) + OH⁻(aq) → H₂O(l) • ΔH ≈ −57.3 kJ mol⁻¹ • NaCl(l) → Na⁺(l) + Cl⁻(l) • CH₃COOH + H₂O ⇌ H₃O⁺ + CH₃COO⁻ • HCl + NaOH → NaCl + H₂O',
      ],
      [
        'Crystal structure and characteristic ion colours provide evidence for ions. For calcium hydroxide, separate clear saturated solution from excess solid at constant temperature. A 25 cm³ portion neutralised by V cm³ of 0.01 mol dm⁻³ HCl has hydroxide concentration c. Permanganate is purple, chromate yellow and dichromate orange. In the titration, solid carried into the sample would dissolve as acid is added and increase the titre.',
        'ස්ඵටික ව්‍යුහය හා ලාක්ෂණික අයන වර්ණ අයන පැවැත්මට සාක්ෂි වේ. නියත උෂ්ණත්වයේදී කැල්සියම් හයිඩ්‍රොක්සයිඩ් සංතෘප්ත ද්‍රාවණය අතිරික්ත ඝනයෙන් වෙන් කරන්න. එයින් 25 cm³ උදාසීන කිරීමට 0.01 mol dm⁻³ HCl පරිමාව V cm³ නම් හයිඩ්‍රොක්සයිඩ් සාන්ද්‍රණය c සොයන්න. පර්මැංගනේට් දම් පාටය. ක්‍රෝමේට් කහ පාට වන අතර ඩයික්‍රෝමේට් තැඹිලි පාටය. නියැදියට ඝනය එක් වුවහොත් අම්ලය එකතු කරන විට එය දිය වී වැය වන අම්ල පරිමාව වැඩි වේ.',
        'Ca(OH)₂ ⇌ Ca²⁺ + 2OH⁻ • c = 0.01V/25 • [Ca²⁺] = c/2 • Ksp = c³/2 • MnO₄⁻ • CrO₄²⁻ • Cr₂O₇²⁻ • n(HCl) = 0.01V/1000 mol • n(OH⁻) = n(HCl) • Ksp = [Ca²⁺][OH⁻]²',
      ],
      [
        'A common OH⁻ ion from sodium hydroxide reduces calcium hydroxide solubility. Compare 0.1, 0.01 and 0.001 mol dm⁻³ NaOH. Subtract the original NaOH concentration b from the total measured hydroxide c to obtain the hydroxide from the solid. At fixed temperature the solution with the largest starting hydroxide concentration dissolves the least Ca(OH)₂.',
        'සෝඩියම් හයිඩ්‍රොක්සයිඩ් සපයන පොදු OH⁻ අයනය කැල්සියම් හයිඩ්‍රොක්සයිඩ් ද්‍රාව්‍යතාව අඩු කරයි. 0.1, 0.01 හා 0.001 mol dm⁻³ NaOH ද්‍රාවණ සසඳන්න. ඝනයෙන් ලැබුණු හයිඩ්‍රොක්සයිඩ් සෙවීමට මැනූ මුළු සාන්ද්‍රණය c වෙතින් මුල් NaOH සාන්ද්‍රණය b අඩු කරන්න. නියත උෂ්ණත්වයේදී ආරම්භක හයිඩ්‍රොක්සයිඩ් සාන්ද්‍රණය වැඩිම ද්‍රාවණයේ දිය වන්නේ අවම Ca(OH)₂ ප්‍රමාණයයි.',
        '[Ca²⁺] = (c − b)/2 • Ksp = (c − b)c²/2 • NaOH → Na⁺ + OH⁻ • c = b + 2s • Ksp = s(b + 2s)² • b ≫ 2s ⇒ s ≈ Ksp/b²',
      ],
      [
        'Solubility depends on temperature, solute, solvent, common ions and reactions that remove ions. The solubility product is the product of equilibrium ion concentrations raised to their stoichiometric powers in a saturated solution. Omit the pure solid. In a saturated solution in contact with the solid, the rates of dissolution and crystallisation are equal.',
        'ද්‍රාව්‍යතාව උෂ්ණත්වය, ද්‍රාව්‍යයේ හා ද්‍රාවකයේ ස්වභාවය, පොදු අයන හා අයන ඉවත් කරන ප්‍රතික්‍රියා මත රඳා පවතී. සංතෘප්ත ද්‍රාවණයේ අයන සාන්ද්‍රණ අදාළ සංගුණක බලවලට නංවා ගුණ කළ විට ද්‍රාව්‍යතා ගුණිතය ලැබේ. සංශුද්ධ ඝනය ඇතුළත් නොකරන්න. ඝනය සමග ස්පර්ශයේ පවතින සංතෘප්ත ද්‍රාවණයක දියවීමේ හා ස්ඵටිකීකරණයේ ශීඝ්‍රතා සමාන වේ.',
        'Ca(OH)₂ → s, 2s • Ksp = s(2s)² = 4s³ = 4 × 10⁻¹² • s = 10⁻⁴ mol dm⁻³ • Ca(OH)₂(s) ⇌ Ca²⁺(aq) + 2OH⁻(aq) • s³ = (4 × 10⁻¹²)/4 = 10⁻¹² • [OH⁻] = 2 × 10⁻⁴ mol dm⁻³',
      ],
      [
        'For calcium hydroxide of molar solubility 2 × 10⁻⁴, calculate both ion concentrations before substitution. Compare the current ionic product Q with Ksp at the same temperature. A common ion alters solubility while Ksp remains fixed for the same solvent and temperature. When combining solutions, calculate Q with each concentration after dilution to the combined volume and before precipitation.',
        'කැල්සියම් හයිඩ්‍රොක්සයිඩ් මවුලික ද්‍රාව්‍යතාව 2 × 10⁻⁴ නම් පළමුව අයන සාන්ද්‍රණ දෙකම සොයන්න. අයනික ගුණිතය Q හා Ksp සසඳන්න. Q අඩු නම් අසංතෘප්තය. සමාන නම් සංතෘප්තය. වැඩි නම් අවක්ෂේප වේ. එකම ද්‍රාවකයේ නියත උෂ්ණත්වයේ පොදු අයනයෙන් Ksp වෙනස් නොවේ. ද්‍රාවණ මිශ්‍ර කළ විට මුළු පරිමාවට තනුක වූ පසු හා අවක්ෂේප සෑදීමට පෙර පවතින සාන්ද්‍රණ යොදා Q සොයන්න.',
        'Ksp = (2 × 10⁻⁴)(4 × 10⁻⁴)² = 3.2 × 10⁻¹¹ mol³ dm⁻⁹ • Q < Ksp unsaturated • Q = Ksp saturated • Q > Ksp precipitation • [Ca²⁺] = 2 × 10⁻⁴ mol dm⁻³ • [OH⁻] = 4 × 10⁻⁴ mol dm⁻³ • Q = [Ca²⁺][OH⁻]²',
      ],
      [
        'Selective precipitation separates cations. Group I chlorides AgCl, PbCl₂ and Hg₂Cl₂ precipitate in dilute chloride. Excess chloride can complex lead. At low sulfide concentration in acid, very insoluble group II sulfides precipitate, including black PbS, CuS and HgS and yellow CdS. All three chlorides are white. In the filtrate, identify brown SnS, yellow SnS₂ and As₂S₃, orange Sb₂S₃ and dark Bi₂S₃ by colour and cation charge.',
        'තෝරාගත් අවක්ෂේපණයෙන් කැටායන වෙන් කරයි. තනුක ක්ලෝරයිඩ් හමුවේ I කාණ්ඩයේ AgCl, PbCl₂ හා Hg₂Cl₂ අවක්ෂේප වේ. අතිරික්ත ක්ලෝරයිඩ් සමග ඊයම් සංකීර්ණ සෑදිය හැකිය. ආම්ලික මාධ්‍යයේ අඩු සල්ෆයිඩ් සාන්ද්‍රණයකදී පවා II කාණ්ඩයේ කළු PbS, CuS, HgS හා කහ CdS අවක්ෂේප වේ. ක්ලෝරයිඩ තුනම සුදුය. පෙරනයේ සෑදෙන දුඹුරු SnS, කහ SnS₂ හා As₂S₃, තැඹිලි Sb₂S₃ සහ තද පැහැති Bi₂S₃ වර්ණය හා කැටායනයේ ආරෝපණය අනුව හඳුනාගන්න.',
        'Ag⁺ + Cl⁻ → AgCl(s) • PbCl₂ + 2Cl⁻ ⇌ [PbCl₄]²⁻ • Bi₂S₃ • SnS • SnS₂ • Sb₂S₃ • As₂S₃ • Pb²⁺ + 2Cl⁻ → PbCl₂(s) • Hg₂²⁺ + 2Cl⁻ → Hg₂Cl₂(s) • Ksp(AgCl) ≈ 1 × 10⁻¹⁰ • Ksp(PbCl₂) ≈ 1 × 10⁻⁵ • Ksp(Hg₂Cl₂) ≈ 1 × 10⁻¹⁸ • Cu²⁺ + S²⁻ → CuS(s) • 2Bi³⁺ + 3S²⁻ → Bi₂S₃(s) • Sn⁴⁺ + 2S²⁻ → SnS₂(s) • 2Sb³⁺ + 3S²⁻ → Sb₂S₃(s) • 2As³⁺ + 3S²⁻ → As₂S₃(s)',
      ],
      [
        'Acid suppresses the two stages of H₂S ionisation. In group III analysis the NH₄Cl/ammonia buffer controls OH⁻. Iron(III), aluminium and chromium(III) hydroxides exceed their Ksp values at a hydroxide concentration low enough to leave other cations in solution. Oxidising Fe²⁺ to Fe³⁺ allows precipitation of red-brown Fe(OH)₃. Al(OH)₃ is a white gel and Cr(OH)₃ is grey-green. Added ammonium ions suppress ionisation of ammonia.',
        'අම්ලය H₂S අයනීකරණ පියවර දෙකම අඩු කරයි. III කාණ්ඩ විශ්ලේෂණයේදී NH₄Cl හා ඇමෝනියා ස්වාරක්ෂකය OH⁻ පාලනය කරයි. අනෙක් කැටායන ද්‍රාවණයේ පවතින අඩු OH⁻ සාන්ද්‍රණයකදී පවා යකඩ(III), ඇලුමිනියම් හා ක්‍රෝමියම්(III) හයිඩ්‍රොක්සයිඩ් අවක්ෂේප වේ. Fe²⁺ අයන Fe³⁺ බවට ඔක්සිකරණය කිරීමෙන් රතු දුඹුරු Fe(OH)₃ අවක්ෂේප කළ හැකිය. Al(OH)₃ සුදු ජෙලියකි. Cr(OH)₃ අළු කොළ පැහැතිය. එකතු කළ ඇමෝනියම් අයන ඇමෝනියා අයනීකරණය අඩු කරයි.',
        'H₂S ⇌ H⁺ + HS⁻ ⇌ 2H⁺ + S²⁻ • [S²⁻] = Ka₁Ka₂[H₂S]/[H⁺]² • M³⁺ + 3OH⁻ → M(OH)₃ • Ka₁ = 9.1 × 10⁻⁸ • Ka₂ = 1.2 × 10⁻¹⁵ • NH₄Cl → NH₄⁺ + Cl⁻ • NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ • Ksp = [M³⁺][OH⁻]³ • [OH⁻] = (Ksp/[M³⁺])^(1/3)',
      ],
      [
        'Base raises free sulfide concentration, precipitating group IV ZnS (white), MnS (pink), CoS and NiS (black). Group V calcium, strontium and barium form white carbonates. For solubility calculations multiply molar solubility s by each ion coefficient before raising to powers. Ammonium carbonate supplies carbonate ions. In the second exercise, 100 cm³ is 0.100 dm³ and the dissolved mass is 2.4 × 10⁻³ g.',
        'භාෂ්මික මාධ්‍යයේ සල්ෆයිඩ් සාන්ද්‍රණය වැඩිවීමෙන් IV කාණ්ඩයේ සුදු ZnS, රෝස MnS හා කළු CoS, NiS අවක්ෂේප වේ. V කාණ්ඩයේ කැල්සියම්, ස්ට්‍රොන්ෂියම් හා බේරියම් සුදු කාබනේට සාදයි. බලවලට නැංවීමට පෙර මවුලික ද්‍රාව්‍යතාව s එක් එක් අයනයේ සංගුණකයෙන් ගුණ කරන්න. ඇමෝනියම් කාබනේට් මගින් කාබනේට් අයන ලැබේ. දෙවන අභ්‍යාසයේ 100 cm³ යනු 0.100 dm³ වන අතර දිය වූ ස්කන්ධය 2.4 × 10⁻³ g වේ.',
        'A₂X₃ → Ksp = (2s)²(3s)³ = 108s⁵ ≈ 1.1 × 10⁻²³ ⇒ s ≈ 10⁻⁵ • ML₂ → s = 0.0024/(60 × 0.1) = 4 × 10⁻⁴ ⇒ Ksp = 4s³ = 2.56 × 10⁻¹⁰ • H₂S + 2OH⁻ ⇌ S²⁻ + 2H₂O • Zn²⁺ + S²⁻ → ZnS(s) • Mn²⁺ + S²⁻ → MnS(s) • Co²⁺ + S²⁻ → CoS(s) • Ni²⁺ + S²⁻ → NiS(s) • (NH₄)₂CO₃ → 2NH₄⁺ + CO₃²⁻ • Ca²⁺ + CO₃²⁻ → CaCO₃(s) • Sr²⁺ + CO₃²⁻ → SrCO₃(s) • Ba²⁺ + CO₃²⁻ → BaCO₃(s) • n(ML₂) = 0.0024/60 = 4 × 10⁻⁵ mol • [L⁻] = 8 × 10⁻⁴ mol dm⁻³',
      ],
    ],
  },
  {
    title: ['Phase equilibrium', 'කලාප සමතුලිතතාව'],
    unit: 12,
    pages: [
      [
        'In a closed vessel some liquid molecules have enough kinetic energy to escape from the surface. As vapour accumulates, condensation accelerates. Dynamic equilibrium occurs when evaporation and condensation rates match. Heating increases the fraction of energetic molecules and the equilibrium pressure. At first there is no vapour to condense. The number of molecules in each phase becomes constant at equilibrium, although individual molecules keep changing phase.',
        'සංවෘත භාජනයක ද්‍රව පෘෂ්ඨයේ ප්‍රමාණවත් චාලක ශක්තියක් ඇති අණු වාෂ්ප වෙයි. වාෂ්ප එකතුවන විට ඝනීභවන ශීඝ්‍රතාව වැඩිවේ. වාෂ්පීභවන හා ඝනීභවන ශීඝ්‍රතා සමාන වූ විට ගතික සමතුලිතතාව ලැබේ. උෂ්ණත්වය වැඩි කරන විට ශක්තිය වැඩි අණු භාගයත් පීඩනයත් වැඩිවේ. මුලදී ඝනීභවනයට වාෂ්ප නැත. සමතුලිතතාවයේදී එක් එක් කලාවේ අණු ගණන නියත වුවත් තනි අණු දිගටම කලාව මාරු කරයි.',
        'A(l) ⇌ A(g) • T₁ > T₂ ⇒ P₁ > P₂ • A(g) ⇌ A(l)',
      ],
      [
        'Saturated vapour pressure is the pressure of vapour in equilibrium with its liquid at a given temperature. It rises nonlinearly with temperature. Boiling starts when vapour pressure matches external pressure. Lowering external pressure lowers the boiling point. On a plot with temperature on the horizontal axis and pressure on the vertical axis, draw a horizontal line at the external pressure. Project its intersection with the curve down to read the boiling point. Water boils below 100 °C at high altitude.',
        'දී ඇති උෂ්ණත්වයක ද්‍රවය සමග සමතුලිත වාෂ්පයේ පීඩනය සංතෘප්ත වාෂ්ප පීඩනයයි. එය උෂ්ණත්වය සමග රේඛීය නොවන ලෙස වැඩිවේ. වාෂ්ප පීඩනය බාහිර පීඩනයට සමාන වූ විට ද්‍රවය නටයි. බාහිර පීඩනය අඩු කළ විට තාපාංකය අඩුවේ. තිරස් අක්ෂයේ උෂ්ණත්වයත් සිරස් අක්ෂයේ පීඩනයත් දක්වන්න. බාහිර පීඩන අගය හරහා තිරස් රේඛාවක් ඇඳ එය වක්‍රය ඡේදනය කරන ලක්ෂ්‍යයෙන් පහළට ලම්බයක් ඇඳ තාපාංකය කියවන්න. ඉහළ කඳුකරයේ ජලය 100 °C ට අඩු උෂ්ණත්වයකදී නටයි.',
        'Pᵥₐₚ(Tᵦ) = Pₑₓₜ • 1 atm = 760 mmHg • Pₑₓₜ ↓ ⇒ Tᵦ ↓ • Pₑₓₜ ↑ ⇒ Tᵦ ↑',
      ],
      [
        'Read normal boiling points at the intersection of vapour pressure curves with the 1 atm line. Stronger intermolecular attractions lower vapour pressure. Hydrogen bonding makes ethanol boil above diethyl ether despite its lower molar mass. Greater molecular size generally strengthens dispersion forces. At one temperature the order of vapour pressures is reversed. Ether has no O–H donor, ethanol has one O–H group and water forms an extended hydrogen-bonded network.',
        'වාෂ්ප පීඩන වක්‍රය 1 atm රේඛාව හමුවන උෂ්ණත්වය සාමාන්‍ය තාපාංකයයි. අන්තර් අණුක ආකර්ෂණ ප්‍රබල විට වාෂ්ප පීඩනය අඩුය. එතනෝල්හි මවුලික ස්කන්ධය අඩු වුවත් හයිඩ්‍රජන් බන්ධන නිසා එහි තාපාංකය ඩයිඑතිල් ඊතර්වලට වඩා වැඩිය. අණුව විශාල වන විට සාමාන්‍යයෙන් විසරණ බල වැඩිවේ. එකම උෂ්ණත්වයකදී වාෂ්ප පීඩන අනුපිළිවෙළ ප්‍රතිවිරුද්ධය. ඊතරයේ O–H බන්ධන නැත. එතනෝල්වල එක් O–H කාණ්ඩයක් ඇත. ජල අණු හයිඩ්‍රජන් බන්ධන ජාලයක් සාදයි.',
        'C₂H₅OC₂H₅ ≈ 34.6 °C • C₂H₅OH ≈ 78 °C • H₂O = 100 °C • Tᵦ(C₂H₅OC₂H₅) < Tᵦ(C₂H₅OH) < Tᵦ(H₂O) • P°(C₂H₅OC₂H₅) > P°(C₂H₅OH) > P°(H₂O)',
      ],
      [
        'Above the critical temperature a gas cannot be liquefied by pressure alone. In the pressure–temperature diagram of water, the sublimation, fusion and vaporisation boundaries meet at the triple point. The liquid–vapour boundary ends at the critical point. The ice–water line slopes backwards because ice is less dense. Below the triple-point pressure, heating ice gives vapour directly. At the triple point all three phases coexist. Along the fusion curve increasing pressure lowers the melting point of ice.',
        'අවධි උෂ්ණත්වයට ඉහළදී පීඩනයෙන් පමණක් වායුවක් ද්‍රව කළ නොහැකිය. ජලයේ පීඩන හා උෂ්ණත්ව රූපසටහනේ ඌර්ධ්වපාතන, විලයන හා වාෂ්පීභවන වක්‍ර ත්‍රික ලක්ෂ්‍යයේදී හමුවේ. ද්‍රව වාෂ්ප වක්‍රය අවධි ලක්ෂ්‍යයෙන් අවසන් වේ. අයිස් ඝනත්වය අඩු නිසා අයිස් ජල රේඛාවේ අනුක්‍රමණය ඍණය. ත්‍රික ලක්ෂ්‍ය පීඩනයට අඩු පීඩනයකදී අයිස් රත් කළ විට කෙළින්ම වාෂ්ප ලැබේ. ත්‍රික ලක්ෂ්‍යයේදී කලා තුනම සමතුලිතය. විලයන වක්‍රය දිගේ පීඩනය වැඩි කළ විට අයිස්වල ද්‍රවාංකය අඩු වේ.',
        'H₂O triple point 273.16 K, ≈ 0.006 atm • Tc ≈ 647 K (H₂O), 405 K (NH₃), 304 K (CO₂) • P = 1 atm ⇒ Tₘ ≈ 273.15 K, Tᵦ ≈ 373.15 K • Pc(H₂O) ≈ 218 atm',
      ],
      [
        'Raoult’s law states that each volatile component of an ideal solution contributes a partial pressure equal to its liquid mole fraction times its pure vapour pressure at the same temperature. Distinguish liquid fractions x from vapour fractions y. Total pressure follows Dalton’s law. Use the mole numbers of one phase at a time. A liquid and its equilibrium vapour usually differ in composition.',
        'රවුල් නියමය අනුව පරිපූර්ණ ද්‍රාවණයක එක් එක් වාෂ්පශීලී සංඝටකයේ ආංශික පීඩනය එම උෂ්ණත්වයේ එහි සංශුද්ධ වාෂ්ප පීඩනය හා ද්‍රව මවුල භාගයේ ගුණිතයයි. ද්‍රව මවුල භාග x හා වාෂ්ප මවුල භාග y වෙන් කර හඳුනාගන්න. මුළු පීඩනය සඳහා ඩෝල්ටන් නියමය යොදන්න. වරකට එක් කලාවකට අයත් මවුල ගණන් පමණක් යොදන්න. ද්‍රවය හා එය සමග සමතුලිත වාෂ්පය සාමාන්‍යයෙන් සංයුතියෙන් වෙනස්ය.',
        'pA = xA pA° • pB = xB pB° • P = pA + pB • xA + xB = yA + yB = 1 • xA = nA(l)/[nA(l) + nB(l)] • yA = nA(g)/[nA(g) + nB(g)] • yA = pA/P • yB = pB/P',
      ],
      [
        'For component A, evaporation rate is proportional to its liquid mole fraction and condensation rate to its partial pressure. Equate the rates at equilibrium. For pure A, xA is one, identifying the proportionality constant as its pure vapour pressure.',
        'A සංඝටකයේ වාෂ්පීභවන ශීඝ්‍රතාව ද්‍රවයේ A මවුල භාගයටත් ඝනීභවන ශීඝ්‍රතාව ආංශික පීඩනයටත් සමානුපාතිකය. සමතුලිතතාවේදී ශීඝ්‍රතා සමාන කරන්න. සංශුද්ධ A සඳහා xA එකක් බැවින් සමානුපාතිකතා නියතය සංශුද්ධ වාෂ්ප පීඩනයයි.',
        'k₁xA = k₂pA • pA = (k₁/k₂)xA • k₁/k₂ = pA° • pA = [A(g)]RT • r(e) = k₁xA • r(c) = k₂pA • xA = 1 ⇒ pA = pA° • pB = (1 − xA)pB°',
      ],
      [
        'In an ideal binary mixture, attractions A–A, B–B and A–B are similar. Mixing produces negligible volume or enthalpy change. The partial pressures and their sum vary linearly with liquid composition. The total pressure line connects the two pure-component pressures. Read the endpoints for xA equal to zero and one. The slope of the total pressure line against xA is the difference between the pure vapour pressures.',
        'පරිපූර්ණ ද්වි සංඝටක මිශ්‍රණයක A–A, B–B හා A–B ආකර්ෂණ ආසන්නව සමානය. මිශ්‍ර කිරීමේදී පරිමා හා එන්තැල්පි වෙනස නොගිණිය හැකිය. ආංශික පීඩන හා ඒවායේ එකතුව ද්‍රව සංයුතිය සමග රේඛීයව වෙනස් වේ. මුළු පීඩන රේඛාව සංශුද්ධ සංඝටක පීඩන දෙක යා කරයි. xA ශුන්‍ය හා එක වන අන්ත ලක්ෂ්‍ය කියවන්න. xA ට එරෙහි මුළු පීඩන රේඛාවේ අනුක්‍රමණය සංශුද්ධ ද්‍රව දෙකේ වාෂ්ප පීඩන වෙනසයි.',
        'ΔHmix ≈ 0 • ΔVmix ≈ 0 • P = pB° + (pA° − pB°)xA • C₆H₆/C₆H₅CH₃ • pA(0) = 0 • pB(0) = pB° • pA(1) = pA° • pB(1) = 0 • P = pA° + (pB° − pA°)xB',
      ],
      [
        'Positive deviation from Raoult’s law arises when unlike attractions are weaker. Molecules escape more readily. The pressure curve lies above the ideal line and the boiling temperature is lower. Mixing often absorbs heat and expands the liquid. A large deviation may give a minimum-boiling azeotrope. In the illustrated mixture, breaking the original attractions takes more energy than is released by forming unlike attractions. At the pressure maximum both phases have the same composition.',
        'අසමාන අණු අතර ආකර්ෂණ දුබල වූ විට රවුල් නියමයෙන් ධන අපගමනයක් ඇතිවේ. අණු පහසුවෙන් වාෂ්ප වන නිසා පීඩන වක්‍රය පරිපූර්ණ රේඛාවට ඉහළින් පිහිටයි. තාපාංකය අඩුය. මිශ්‍ර කිරීමේදී බොහෝවිට තාපය අවශෝෂණය වී පරිමාව වැඩිවේ. විශාල අපගමනයකදී අවම තාපාංක ස්ථිරතාපී මිශ්‍රණයක් සෑදිය හැකිය. දක්වා ඇති මිශ්‍රණයේ වෙනස් අණු අතර ආකර්ෂණ ඇතිවීමෙන් නිදහස් වන ශක්තියට වඩා වැඩි ශක්තියක් මුල් ආකර්ෂණ බිඳීමට අවශ්‍යය. පීඩනය උපරිම වන විට කලා දෙකේ සංයුතිය එකමය.',
        'P > xA pA° + xB pB° • CH₃COCH₃/CS₂ • C₂H₅OH/C₆H₆ • ΔHmix > 0 • ΔVmix > 0 • 10 cm³ + 10 cm³ → Vmix > 20 cm³ • pA > xA pA° • pB > xB pB°',
      ],
      [
        'Negative deviation results from strong unlike attractions such as hydrogen bonding between propanone and chloroform. Vapour pressure lies below the ideal line. Mixing often releases heat and reduces volume. A large deviation may produce a maximum-boiling azeotrope. In the example the carbonyl oxygen of propanone attracts the partially positive H atom of chloroform. A pressure minimum corresponds to a boiling point maximum.',
        'ප්‍රොපනෝන් හා ක්ලෝරොෆෝම් අතර හයිඩ්‍රජන් බන්ධන වැනි ප්‍රබල විෂම අණුක ආකර්ෂණ නිසා ඍණ අපගමනයක් ඇතිවේ. වාෂ්ප පීඩනය පරිපූර්ණ රේඛාවට පහළය. මිශ්‍ර කිරීමේදී බොහෝවිට තාපය පිටවී පරිමාව අඩුවේ. විශාල අපගමනයකදී උපරිම තාපාංක ස්ථිරතාපී මිශ්‍රණයක් සෑදිය හැකිය. මෙහි ප්‍රොපනෝන්වල කාබොනයිල් ඔක්සිජන් වෙත ක්ලෝරොෆෝම්වල අර්ධ ධන H පරමාණුව ආකර්ෂණය වේ. අවම පීඩනයකට අනුරූප වන්නේ උපරිම තාපාංකයකි.',
        'P < xA pA° + xB pB° • CH₃COCH₃/CHCl₃ • H₂O/HCl • ΔHmix < 0 • ΔVmix < 0 • 10 cm³ + 10 cm³ → Vmix < 20 cm³ • pA < xA pA° • pB < xB pB° • (CH₃)₂C=O⋯H–CCl₃',
      ],
      [
        'Simple distillation separates a volatile liquid from a nonvolatile solute or a much less volatile liquid. The thermometer bulb measures vapour at the side arm. Vapour condenses in the Liebig condenser, with cooling water entering below and leaving above. The receiver collects distillate. Anti-bumping granules provide sites for bubble formation. Cooling water travels against the flow of vapour and keeps the outer jacket full. The nonvolatile material stays in the boiling flask.',
        'සරල ආසවනයෙන් වාෂ්පශීලී ද්‍රවයක් වාෂ්පශීලී නොවන ද්‍රාව්‍යයකින් හෝ ඉතා අඩු වාෂ්පශීලී ද්‍රවයකින් වෙන් කරයි. උෂ්ණත්වමාන බල්බය පැති නළය අසල වාෂ්ප උෂ්ණත්වය මනියි. ලීබිග් ශීතකයේ පහළින් සිසිල් ජලය ඇතුළු වී ඉහළින් පිටවේ. ඝනීභවනය වූ ආසවය ග්‍රාහකයට එකතු වේ. තාපාංක කැට වාෂ්ප බුබුළු සෑදීමට ස්ථාන සපයයි. සිසිලන ජලය වාෂ්ප ගමන් කරන දිශාවට විරුද්ධව ගලා ගොස් පිටත ආවරණය පිරී තබයි. වාෂ්පශීලී නොවන ද්‍රව්‍යය ආසවන ප්ලාස්කයේ ඉතිරි වේ.',
        '',
      ],
      [
        'Fractional distillation separates miscible volatile liquids of close boiling points. The fractionating column is hotter at the bottom. Repeated condensation and evaporation enrich rising vapour in the more volatile component. The less volatile component returns towards the flask. Packing increases the contact area between descending liquid and ascending vapour. Once most A has distilled, the head temperature rises towards the boiling point of B.',
        'භාගික ආසවනයෙන් ආසන්න තාපාංක ඇති මිශ්‍ර වන වාෂ්පශීලී ද්‍රව වෙන් කරයි. භාගික ආසවන කුලුනේ පහළ උෂ්ණත්වය වැඩිය. නැවත නැවත ඝනීභවනය හා වාෂ්පීභවනය නිසා ඉහළ යන වාෂ්පයේ වඩා වාෂ්පශීලී සංඝටකයේ ප්‍රතිශතය වැඩිවේ. අඩු වාෂ්පශීලී සංඝටකය බැලුනය දෙසට ගලා එයි. තීරුව තුළ ඇසිරූ ද්‍රව්‍ය නිසා පහළට ගලන ද්‍රවය හා ඉහළට යන වාෂ්පය අතර ස්පර්ශ වර්ගඵලය වැඩි වේ. A වැඩි කොටස ආසවනය වූ පසු ඉහළ උෂ්ණත්වමානයේ පාඨය B හි තාපාංකය වෙත ඉහළ යයි.',
        'pA° > pB° ⇒ Tᵦ(A) < Tᵦ(B) ⇒ yA > xA • xA + xB = 1 • yA + yB = 1 • yB < xB',
      ],
      [
        'Combine Raoult’s and Dalton’s laws to calculate the vapour composition. On a temperature–composition diagram a horizontal line joins coexisting liquid and vapour. Condense that vapour and repeat. Each ideal stage multiplies the A to B mole ratio by the relative volatility at that temperature. The lower curve marks the first bubble of vapour on heating liquid. The upper curve marks the first drop of condensate on cooling vapour. Between the curves, both phases are present.',
        'රවුල් හා ඩෝල්ටන් නියම එක් කර වාෂ්ප සංයුතිය ගණනය කරන්න. උෂ්ණත්ව සංයුති රූපසටහනේ තිරස් රේඛාවක් සමතුලිත ද්‍රව හා වාෂ්ප සංයුති යා කරයි. එම වාෂ්පය ඝනීභවනය කර ක්‍රියාව නැවත කරන්න. සෑම පරිපූර්ණ පියවරකදීම A හා B මවුල අනුපාතය එම උෂ්ණත්වයේ සාපේක්ෂ වාෂ්පශීලීතාවෙන් ගුණ වේ. පහළ වක්‍රය ද්‍රවය රත් කරන විට පළමු වාෂ්ප බුබුළ සෑදෙන අවස්ථාව දක්වයි. ඉහළ වක්‍රය වාෂ්පය සිසිල් කරන විට පළමු ද්‍රව බිඳුව ලැබෙන අවස්ථාව දක්වයි. වක්‍ර අතර කලා දෙකම පවතී.',
        'yA = xA pA°/P • yA/yB = (pA°/pB°)(xA/xB) • α = pA°/pB° • yA = αxA/[1 + (α − 1)xA] • pA/pB = yA/yB • x′A = yA • x′B = yB • y′A/y′B = α′(yA/yB) • y′A/y′B = α′α(xA/xB)',
      ],
    ],
  },
  {
    title: ['Electrochemistry', 'විද්‍යුත් රසායනය'],
    unit: 13,
    pages: [
      [
        'An electrode connects an electronic conductor to an electrolyte. A metal dipped in a solution of its own ions can dissolve as cations or receive ions deposited as metal. Charge separation at this interface establishes an electrode potential. When dissolution predominates, electrons remain in the metal. When deposition predominates, cations take electrons from the metal. At equilibrium the forward and reverse rates match.',
        'ඉලෙක්ට්‍රෝඩයක් ඉලෙක්ට්‍රෝන සන්නායකයක් හා විද්‍යුත් විච්ඡේද්‍යයක් සම්බන්ධ කරයි. තම අයන සහිත ද්‍රාවණයක ගිල්වූ ලෝහයකින් කැටායන ද්‍රාවණයට යාම හෝ අයන ලෝහය ලෙස තැන්පත් වීම සිදුවේ. අතුරු මුහුණතේ ආරෝපණ වෙන්වීමෙන් ඉලෙක්ට්‍රෝඩ විභවයක් ඇතිවේ. දියවීම ප්‍රමුඛ වූ විට ඉලෙක්ට්‍රෝන ලෝහයේ ඉතිරි වේ. තැන්පත් වීම ප්‍රමුඛ වූ විට කැටායන ලෝහයෙන් ඉලෙක්ට්‍රෝන ලබා ගනී. සමතුලිතතාවයේදී ඉදිරි හා පසු ප්‍රතික්‍රියා ශීඝ්‍රතා සමාන වේ.',
        'Mⁿ⁺ + ne⁻ ⇌ M(s) • Zn²⁺ + 2e⁻ ⇌ Zn • Ag⁺ + e⁻ ⇌ Ag • M(s) ⇌ Mⁿ⁺(aq) + ne⁻ • Zn(s) │ Zn²⁺(aq) • Ag(s) │ Ag⁺(aq)',
      ],
      [
        'Write electrode reactions as reductions for comparison. A metal–insoluble salt electrode responds to the salt anion. The calomel reference consists of mercury in contact with mercury(I) chloride and KCl of known concentration. A platinum wire connects to the liquid mercury. A porous junction lets ions move between the KCl solution and the external electrolyte.',
        'සැසඳීම සඳහා ඉලෙක්ට්‍රෝඩ ප්‍රතික්‍රියා ඔක්සිහරණ ලෙස ලියන්න. ලෝහ හා අද්‍රාව්‍ය ලවණ ඉලෙක්ට්‍රෝඩයක් ලවණයේ ඇනායනයට සංවේදීය. කැලොමල් යොමු ඉලෙක්ට්‍රෝඩයේ රසදිය, රසදිය(I) ක්ලෝරයිඩ් හා දන්නා සාන්ද්‍රණයක KCl ස්පර්ශව පවතී. ප්ලැටිනම් කම්බියක් ද්‍රව රසදියට සම්බන්ධ වේ. සවිවර සන්ධිය හරහා KCl ද්‍රාවණය හා බාහිර විද්‍යුත් විච්ඡේද්‍යය අතර අයන ගමන් කරයි.',
        'Mg²⁺ + 2e⁻ ⇌ Mg • Cu²⁺ + 2e⁻ ⇌ Cu • Hg₂Cl₂(s) + 2e⁻ ⇌ 2Hg(l) + 2Cl⁻ • Hg(l) │ Hg₂Cl₂(s) │ Cl⁻(aq) • Hg₂Cl₂(s) ⇌ Hg₂²⁺ + 2Cl⁻ • Hg₂²⁺ + 2e⁻ ⇌ 2Hg(l)',
      ],
      [
        'A silver wire coated with AgCl in KCl forms a silver–silver chloride reference. A gas electrode uses an inert conductor in contact with the gas and its ions. Platinised platinum provides a large surface for the reversible hydrogen reaction.',
        'KCl තුළ ඇති AgCl ආලේපිත රිදී කම්බිය රිදී හා රිදී ක්ලෝරයිඩ් යොමු ඉලෙක්ට්‍රෝඩයයි. වායු ඉලෙක්ට්‍රෝඩයක නිෂ්ක්‍රිය සන්නායකය වායුව හා එහි අයන සමග ස්පර්ශ වේ. ප්ලැටිනම් කළු ආලේපයෙන් හයිඩ්‍රජන් ප්‍රතික්‍රියාවට වැඩි පෘෂ්ඨයක් ලැබේ.',
        'AgCl(s) + e⁻ ⇌ Ag(s) + Cl⁻ • 2H⁺ + 2e⁻ ⇌ H₂(g) • Cl₂ + 2e⁻ ⇌ 2Cl⁻ • Ag(s) │ AgCl(s) │ Cl⁻(aq) • Pt(s) │ H₂(g) │ H⁺(aq) • Pt(s) │ Cl₂(g) │ Cl⁻(aq) • AgCl(s) ⇌ Ag⁺ + Cl⁻ • Ag⁺ + e⁻ ⇌ Ag(s)',
      ],
      [
        'In a redox electrode, inert platinum transfers electrons between dissolved oxidised and reduced species. A salt bridge connects half-cells, maintaining charge balance by ion migration and limiting mixing. Choose an electrolyte whose ions do not react with the half-cell solutions. KCl is unsuitable for a half-cell containing Ag⁺ because it removes silver ions as AgCl. A nitrate salt bridge avoids that reaction. Electrons use the external wire.',
        'ඔක්සිකරණ ඔක්සිහරණ ඉලෙක්ට්‍රෝඩයක නිෂ්ක්‍රිය ප්ලැටිනම් ද්‍රාවණයේ විශේෂ අතර ඉලෙක්ට්‍රෝන හුවමාරුවට ඉඩ දෙයි. ලවණ සේතුව අර්ධ කෝෂ සම්බන්ධ කර අයන සංක්‍රමණයෙන් ආරෝපණ තුලනය රකින අතර මිශ්‍රවීම සීමා කරයි. අර්ධ කෝෂ සමග ප්‍රතික්‍රියා නොකරන ලවණයක් තෝරන්න. Ag⁺ ඇති අර්ධ කෝෂයකට KCl නුසුදුසු වන්නේ AgCl ලෙස රිදී අයන අවක්ෂේප වන නිසාය. නයිට්‍රේට ලවණ සේතුවක් එය වළක්වයි. ඉලෙක්ට්‍රෝන ගමන් කරන්නේ බාහිර කම්බියෙනි.',
        'Fe³⁺ + e⁻ ⇌ Fe²⁺ • Pt, Fe³⁺/Fe²⁺ • KNO₃ • KCl • Pt(s) │ Fe³⁺(aq), Fe²⁺(aq) • NH₄NO₃ • Ag⁺ + Cl⁻ → AgCl(s)',
      ],
      [
        'Measure standard reduction potential relative to the standard hydrogen electrode assigned 0 V. Use a high-resistance voltmeter with the half-cells connected by a salt bridge. A test electrode acting as the cathode against hydrogen has positive reduction potential. If the metal is the anode, hydrogen ions are reduced. The measured positive cell voltage then gives the magnitude of the metal’s negative standard reduction potential.',
        'සම්මත ඔක්සිහරණ විභවය මනින්නේ 0 V ලෙස නියම කළ සම්මත හයිඩ්‍රජන් ඉලෙක්ට්‍රෝඩයට සාපේක්ෂවය. ලවණ සේතුවකින් අර්ධ කෝෂ සම්බන්ධ කර ඉහළ ප්‍රතිරෝධී වෝල්ට්මීටරයක් භාවිත කරයි. හයිඩ්‍රජන් ඉලෙක්ට්‍රෝඩයට සාපේක්ෂව කැතෝඩය වන පරීක්ෂණ ඉලෙක්ට්‍රෝඩයේ විභවය ධනය. ලෝහය ඇනෝඩය නම් හයිඩ්‍රජන් අයන ඔක්සිහරණය වේ. එවිට මනින ධන කෝෂ විභවය ලෝහයේ ඍණ සම්මත ඔක්සිහරණ විභවයේ විශාලත්වයට සමානය.',
        'Pt, H₂(g), H⁺(aq) • 298 K • p(H₂) = 1 bar • a(H⁺) = 1 • E° = 0.00 V • M(s) │ Mⁿ⁺(aq) ║ H⁺(aq) │ H₂(g) │ Pt(s) • E°cell = 0 − E°(Mⁿ⁺/M)',
      ],
      [
        'Read the electrochemical series as standard reduction potentials in volts. A more positive value favours reduction and identifies a stronger oxidant on the left of the half-equation. A more negative value identifies a stronger reductant on the right. The oxygen half-equation depends on the medium. In alkali the product is hydroxide. In acid it is water. Use the supplied data table when a question specifies rounded values.',
        'විද්‍යුත් රසායනික ශ්‍රේණියේ අගයන් වෝල්ට්වලින් දක්වන සම්මත ඔක්සිහරණ විභවය. වඩා ධන අගයකදී ඔක්සිහරණ ප්‍රවණතාව වැඩි අතර අර්ධ සමීකරණයේ වම් විශේෂය වඩා ප්‍රබල ඔක්සිකාරකයකි. වඩා ඍණ අගයකදී දකුණු විශේෂය වඩා ප්‍රබල ඔක්සිහාරකයකි. ඔක්සිජන් අර්ධ සමීකරණය මාධ්‍යය මත රඳා පවතී. භාෂ්මික මාධ්‍යයේ ඵලය හයිඩ්‍රොක්සයිඩ් වන අතර ආම්ලික මාධ්‍යයේ ඵලය ජලයයි. ප්‍රශ්නයේ වටයන ලද අගයන් දී ඇත්නම් එම දත්ත වගුව භාවිත කරන්න.',
        'Li⁺ + e⁻ → Li   −3.05 V • K⁺ + e⁻ → K   −2.93 V • Ba²⁺ + 2e⁻ → Ba   −2.90 V • Sr²⁺ + 2e⁻ → Sr   −2.89 V • Ca²⁺ + 2e⁻ → Ca   −2.87 V • Na⁺ + e⁻ → Na   −2.71 V • Mg²⁺ + 2e⁻ → Mg   −2.37 V • Al³⁺ + 3e⁻ → Al   −1.66 V • Mn²⁺ + 2e⁻ → Mn   −1.18 V • Zn²⁺ + 2e⁻ → Zn   −0.76 V • Cr³⁺ + 3e⁻ → Cr   −0.74 V • Fe²⁺ + 2e⁻ → Fe   −0.44 V • Cd²⁺ + 2e⁻ → Cd   −0.40 V • Co²⁺ + 2e⁻ → Co   −0.28 V • Ni²⁺ + 2e⁻ → Ni   −0.25 V • Sn²⁺ + 2e⁻ → Sn   −0.14 V • Pb²⁺ + 2e⁻ → Pb   −0.13 V • 2H⁺ + 2e⁻ → H₂   0.00 V • Cu²⁺ + 2e⁻ → Cu   +0.34 V • O₂ + 2H₂O + 4e⁻ → 4OH⁻   +0.40 V • I₂ + 2e⁻ → 2I⁻   +0.53 V • Hg₂²⁺ + 2e⁻ → 2Hg   +0.79 V • Ag⁺ + e⁻ → Ag   +0.80 V • NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O   +0.96 V • Br₂ + 2e⁻ → 2Br⁻   +1.07 V • Pt²⁺ + 2e⁻ → Pt   +1.20 V • O₂ + 4H⁺ + 4e⁻ → 2H₂O   +1.23 V • Cl₂ + 2e⁻ → 2Cl⁻   +1.36 V • Au³⁺ + 3e⁻ → Au   +1.50 V • F₂ + 2e⁻ → 2F⁻   +2.87 V',
      ],
      [
        'For a galvanic cell write oxidation at the negative anode on the left and reduction at the positive cathode on the right. Single and double vertical lines denote phase boundaries and a salt bridge. Subtract reduction potentials without multiplying them by balancing coefficients.',
        'ගැල්වානික කෝෂයක වම්පස ඍණ ඇනෝඩයේ ඔක්සිකරණය ද දකුණුපස ධන කැතෝඩයේ ඔක්සිහරණය ද ලියන්න. තනි සිරස් ඉර කලාප සීමාවකි. ද්විත්ව ඉර ලවණ සේතුවයි. තුලනයේ සංගුණකවලින් විභව ගුණ නොකර ඔක්සිහරණ විභව දෙකේ වෙනස සොයන්න.',
        'Zn(s) │ Zn²⁺(aq) ║ Cu²⁺(aq) │ Cu(s) • E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 1.10 V • Zn(s) │ Zn²⁺(aq) ║ H⁺(aq) │ H₂(g) │ Pt(s) • Zn + 2H⁺ → Zn²⁺ + H₂ • E°cell = 0.00 − (−0.76) = +0.76 V',
      ],
      [
        'In a Daniell cell zinc dissolves, electrons pass through the outer circuit to copper, and copper ions deposit. Anions move towards the zinc compartment and cations towards copper. Measure emf at negligible current. An opposing voltage can stop or reverse the current. For the ideal standard cell, below 1.10 V zinc dissolves, at 1.10 V net current is zero, and above 1.10 V the reverse reaction is favoured.',
        'ඩැනියෙල් කෝෂයේ සින්ක් දියවී ඉලෙක්ට්‍රෝන බාහිර පරිපථයෙන් තඹ වෙත ගමන් කරයි. තඹ අයන තැන්පත් වේ. ඇනායන සින්ක් අර්ධ කෝෂයටත් කැටායන තඹ අර්ධ කෝෂයටත් ගමන් කරයි. ධාරාව නොගිණිය හැකි විට විද්‍යුත්ගාමක බලය මනියි. විරුද්ධ විභවයකින් ධාරාව නැවැත්වීමට හෝ ආපසු හැරවීමට හැකිය. පරිපූර්ණ සම්මත කෝෂයේ ප්‍රතිවිරුද්ධ විභවය 1.10 V ට අඩු විට සින්ක් දිය වේ. 1.10 V දී ශුද්ධ ධාරාව ශුන්‍ය වේ. 1.10 V ට වැඩි විට ප්‍රතිලෝම ප්‍රතික්‍රියාවට වාසිදායකය.',
        'Zn → Zn²⁺ + 2e⁻ • Cu²⁺ + 2e⁻ → Cu • Zn + Cu²⁺ → Zn²⁺ + Cu • Eopposing < 1.10 V • Eopposing = 1.10 V • Eopposing > 1.10 V • Zn²⁺ + Cu → Zn + Cu²⁺',
      ],
      [
        'Electrolysis uses electrical energy to drive redox change. Reduction occurs at the negative cathode and oxidation at the positive anode. Aqueous CuSO₄ deposits copper. A copper anode dissolves whereas an inert anode evolves oxygen. Concentrated brine produces hydrogen at the cathode, molten NaCl produces sodium.',
        'විද්‍යුත් විච්ඡේදනයේදී විදුලි ශක්තියෙන් රෙඩොක්ස් ප්‍රතික්‍රියාව සිදු කරයි. ඍණ කැතෝඩයේ ඔක්සිහරණයත් ධන ඇනෝඩයේ ඔක්සිකරණයත් වේ. ජලීය CuSO₄ වලින් තඹ තැන්පත්වේ. තඹ ඇනෝඩයක් දියවන අතර නිෂ්ක්‍රිය ඇනෝඩයක ඔක්සිජන් පිටවේ. සාන්ද්‍ර ලුණු ද්‍රාවණයෙන් කැතෝඩයේ හයිඩ්‍රජන් ද විලීන NaCl වලින් සෝඩියම් ද ලැබේ.',
        '2H₂O → O₂ + 4H⁺ + 4e⁻ • 2H₂O + 2e⁻ → H₂ + 2OH⁻ • 2Cl⁻ → Cl₂ + 2e⁻ • Na⁺ + e⁻ → Na • 2H₂O → 2H₂ + O₂ • 2Cu²⁺ + 2H₂O → 2Cu + O₂ + 4H⁺ • Cu → Cu²⁺ + 2e⁻ • Cu²⁺ + 2e⁻ → Cu • 2NaCl(aq) + 2H₂O → H₂ + Cl₂ + 2NaOH(aq) • 2NaCl(l) → 2Na(l) + Cl₂(g)',
      ],
      [
        'Faraday’s laws relate deposited mass to charge and equivalent molar mass. One mole of electrons carries approximately 96,485 C. For constant current I over t seconds, use the number z of electrons per metal ion. Plating quality depends on current density, temperature, pH, concentration and surface cleanliness. At full current efficiency one faraday deposits one mole of silver from Ag⁺ but half a mole of copper from Cu²⁺.',
        'ෆැරඩේ නියම අනුව තැන්පත් ස්කන්ධය ආරෝපණයට හා M/z ට සමානුපාතිකය. ඉලෙක්ට්‍රෝන මවුලයක ආරෝපණය ආසන්නව 96,485 C වේ. තත්පර t ක් පුරා නියත ධාරාව I හා එක් අයනයකට අවශ්‍ය ඉලෙක්ට්‍රෝන ගණන z ගන්න. ආලේපනයේ ගුණය ධාරා ඝනත්වය, උෂ්ණත්වය, pH, සාන්ද්‍රණය හා පෘෂ්ඨ පිරිසිදුකම මත රඳා පවතී. සියයට සියයක ධාරා කාර්යක්ෂමතාවකදී ෆැරඩේ එකකින් Ag⁺ වලින් රිදී මවුලයක් ද Cu²⁺ වලින් තඹ මවුල භාගයක් ද තැන්පත් වේ.',
        'F = eNₐ • Q = It • n(e⁻) = Q/F • m = MIt/(zF) • F ≈ (1.602 × 10⁻¹⁹ C)(6.022 × 10²³ mol⁻¹) • m₁/m₂ = (M₁/z₁)/(M₂/z₂) • m(Ag) ≈ 108 g per F • m(Cu) ≈ 31.8 g per F',
      ],
      [
        'A soluble plating anode replenishes metal ions as they are removed at the cathode. Anodising thickens the protective oxide layer on aluminium by making it the anode. Electroforming builds a metal shell on a shaped conducting surface and separates the shell from the mould. Electroplating leaves a coating attached to an object. In electroforming the deposit itself becomes the finished object.',
        'ද්‍රාව්‍ය ඇනෝඩය කැතෝඩයේදී ඉවත්වන ලෝහ අයන නැවත සපයයි. ඇනෝඩීකරණයේදී ඇලුමිනියම් ඇනෝඩය කර එහි ආරක්ෂිත ඔක්සයිඩ් ස්තරය ඝන කරයි. විද්‍යුත් හැඩගැන්වීමේදී සන්නායක අච්චුව මත ලෝහ ස්තරයක් තැන්පත් කර පසුව එය අච්චුවෙන් වෙන් කරයි. විද්‍යුත් ලෝහාලේපනයේදී ආලේපය වස්තුවට බැඳී පවතී. විද්‍යුත් හැඩගැන්වීමේදී තැන්පත් වූ ලෝහයම අවසන් නිෂ්පාදනය වේ.',
        'Cu(s) → Cu²⁺ + 2e⁻ • Cu²⁺ + 2e⁻ → Cu(s) • 2Al + 3H₂O → Al₂O₃ + 6H⁺ + 6e⁻',
      ],
      [
        'Rusting of iron needs both oxygen and water. Iron oxidises to Fe²⁺ while dissolved oxygen is reduced to OH⁻. Iron(II) hydroxide is further oxidised to iron(III) compounds and hydrated iron(III) oxide. Dry air and oxygen-free water are comparison conditions. A drying agent removes moisture from the air in one tube. In another, boiling removes dissolved oxygen and an oil layer limits its return. The nail exposed to both air and water rusts.',
        'යකඩ මල බැඳීමට ඔක්සිජන් හා ජලය දෙකම අවශ්‍යය. යකඩ Fe²⁺ බවට ඔක්සිකරණය වෙද්දී දියවූ ඔක්සිජන් OH⁻ බවට ඔක්සිහරණය වේ. යකඩ(II) හයිඩ්‍රොක්සයිඩ් තවදුරටත් ඔක්සිකරණය වී යකඩ(III) සංයෝග හා සජල යකඩ(III) ඔක්සයිඩ් සාදයි. වියළි වාතය හා ඔක්සිජන් රහිත ජලය යොදා සසඳයි. එක් නළයක වියළන කාරකය වාතයේ තෙතමනය ඉවත් කරයි. අනෙක් නළයේ ජලය නැටවීමෙන් දිය වූ ඔක්සිජන් ඉවත් වන අතර තෙල් තට්ටුවක් නැවත ඔක්සිජන් ඇතුළු වීම සීමා කරයි. වාතයට හා ජලයට දෙකටම නිරාවරණය වූ ඇණය මලකඩ කයි.',
        'Fe → Fe²⁺ + 2e⁻ • O₂ + 2H₂O + 4e⁻ → 4OH⁻ • Fe²⁺ + 2OH⁻ → Fe(OH)₂ • 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃ • Fe₂O₃·xH₂O • 2Fe + O₂ + 2H₂O → 2Fe(OH)₂',
      ],
      [
        'Under a water drop the oxygen-poor centre acts as an anode and iron dissolves. The oxygen-rich edge is cathodic and forms hydroxide. Electrons travel through the iron, ions move through the water and a rust ring forms where the products meet. Salt increases conductivity. Hydroxide increases pH near the rim. Pitting develops at the centre where metal atoms leave the lattice.',
        'ජල බිඳුවක ඔක්සිජන් අඩු මධ්‍යය ඇනෝඩය වී යකඩ දියවේ. ඔක්සිජන් වැඩි දාරය කැතෝඩය වී හයිඩ්‍රොක්සයිඩ් සාදයි. ඉලෙක්ට්‍රෝන යකඩ හරහා ද අයන ජලය හරහා ද ගමන් කරයි. ඵල හමුවන තැන මල වළල්ලක් සෑදේ. ලවණ ජලයේ සන්නායකතාව වැඩි කරයි. දාරය අසල හයිඩ්‍රොක්සයිඩ් නිසා pH වැඩි වේ. මධ්‍යයේ ලෝහ පරමාණු දැලිසෙන් ඉවත් වන තැන්වල කුහර සෑදේ.',
        'Fe²⁺ + 2OH⁻ → Fe(OH)₂(s) • Fe(s) → Fe²⁺(aq) + 2e⁻ • O₂(aq) + 2H₂O + 4e⁻ → 4OH⁻',
      ],
      [
        'A ferricyanide indicator shows Fe²⁺ near anodic areas in blue. Contact with copper or tin can accelerate corrosion at exposed iron. A more reactive magnesium or zinc sacrificial anode protects iron by making it the cathode. Paint, grease and electroplating provide barriers. A scratch in a zinc coating still leaves zinc available for preferential oxidation. A scratch through tin exposes a small iron anode in contact with a large cathode and can accelerate attack.',
        'ෆෙරිසයනයිඩ් දර්ශකය ඇනෝඩීය ප්‍රදේශයේ Fe²⁺ නිල් පැහැයෙන් පෙන්වයි. තඹ හෝ ටින් ස්පර්ශයෙන් නිරාවරණ යකඩ විඛාදනය වේගවත් විය හැකිය. වඩා ක්‍රියාශීලී මැග්නීසියම් හෝ සින්ක් බිලි ඇනෝඩයක් යකඩ කැතෝඩය කර ආරක්ෂා කරයි. තීන්ත, ග්‍රීස් හා විද්‍යුත් ලෝහාලේපනය බාධක ලෙස ක්‍රියා කරයි. සින්ක් ආලේපය සීරුණත් ඉතිරි සින්ක් ප්‍රමුඛව ඔක්සිකරණය වේ. ටින් ආලේපය සීරුණු තැන කුඩා යකඩ ඇනෝඩයක් විශාල කැතෝඩයක් හා ස්පර්ශ වන නිසා විඛාදනය වේගවත් විය හැකිය.',
        'Zn → Zn²⁺ + 2e⁻ • Mg → Mg²⁺ + 2e⁻ • K₃[Fe(CN)₆] • Al → Al³⁺ + 3e⁻',
      ],
      [
        'In silver or copper electroplating the article is the cathode. Metal ions gain electrons there, while the corresponding metal anode loses mass. With equal current efficiency the anode loss matches the deposit. Contrast a spontaneous galvanic cell with an electrolytic cell driven by a DC supply. In the copper example the positive terminal is connected to copper and the negative terminal to the article. Copper sulfate supplies ions, and the sulfate ion is a spectator.',
        'රිදී හෝ තඹ විද්‍යුත් ලෝහාලේපනයේ භාණ්ඩය කැතෝඩයයි. එහිදී ලෝහ අයන ඉලෙක්ට්‍රෝන ලබාගන්නා අතර ලෝහ ඇනෝඩයේ ස්කන්ධය අඩුවේ. ධාරා කාර්යක්ෂමතා සමාන නම් අඩුවූ හා තැන්පත් වූ ස්කන්ධ සමානය. ගැල්වානික කෝෂය ස්වයංසිද්ධව විදුලිය නිපදවයි. විද්‍යුත් විච්ඡේදන කෝෂයට බාහිර සරල ධාරා සැපයුමක් අවශ්‍යය. තඹ ආලේපනයේදී ධන අග්‍රය තඹ තහඩුවටත් ඍණ අග්‍රය ආලේප කළ යුතු භාණ්ඩයටත් සම්බන්ධ වේ. තඹ සල්ෆේට් අයන සපයන අතර සල්ෆේට් අයනය ප්‍රේක්ෂක අයනයකි.',
        'Ag⁺ + e⁻ → Ag • Ag → Ag⁺ + e⁻ • Cu²⁺ + 2e⁻ → Cu • Cu → Cu²⁺ + 2e⁻ • Ag₂SO₄ ⇌ 2Ag⁺ + SO₄²⁻ • CuSO₄ → Cu²⁺ + SO₄²⁻',
      ],
    ],
  },
  {
    title: ['Environmental chemistry', 'පාරිසරික රසායනය'],
    unit: 14,
    pages: [
      [
        'Dry air is mainly nitrogen and oxygen, with argon and trace gases. Water vapour varies with place and time. Near the ground the troposphere contains most weather and mixing. Above it lies the stratosphere, where ozone absorbs ultraviolet light. Distinguish volume percentages from mass percentages. The percentages below reproduce the older dry-air table in this book. CO₂ varies over time. The strong triple bond makes N₂ relatively unreactive. Temperature generally falls with altitude in the troposphere and rises in the stratosphere.',
        'වියළි වාතයේ ප්‍රධාන වශයෙන් නයිට්‍රජන් හා ඔක්සිජන් ද ආගන් හා අංශුමාත්‍ර වායු ද ඇත. ජල වාෂ්ප ප්‍රමාණය ස්ථානය හා කාලය අනුව වෙනස් වේ. පොළොව ආසන්න පරිවර්තී ගෝලයේ කාලගුණ වෙනස්කම් සිදුවේ. ඉහළ අපරිවර්තී ගෝලයේ ඕසෝන් පාරජම්බුල කිරණ අවශෝෂණය කරයි. පරිමා ප්‍රතිශත හා ස්කන්ධ ප්‍රතිශත වෙන්කර හඳුනාගන්න. පහත ප්‍රතිශත පොතේ පැරණි වියළි වායු වගුවේ අගයන්ය. කාලය සමග CO₂ ප්‍රමාණය වෙනස් වේ. ප්‍රබල ත්‍රිත්ව බන්ධනය නිසා N₂ සාපේක්ෂව අඩු ප්‍රතික්‍රියාශීලීත්වයක් දක්වයි. උස වැඩි වන විට සාමාන්‍යයෙන් පරිවර්තී ගෝලයේ උෂ්ණත්වය අඩු වන අතර අපරිවර්තී ගෝලයේ උෂ්ණත්වය වැඩි වේ.',
        'N₂ 78.08% • O₂ 20.99% • Ar 0.94% • CO₂ 0.03% • Ne, He, Kr, Xe, CH₄, H₂ • N≡N • N₂O, NH₃, SO₂, CO, NO₂, O₃, H₂S',
      ],
      [
        'About 70% of Earth’s surface is covered by water. Most is saline. Much of the small freshwater fraction is frozen or underground. Oxygen and silicon dominate the crust by mass, while the whole Earth has a much greater proportion of iron. The table compares crust and bulk Earth. The book divides water into about 97.4% saline water and 2.6% fresh water. It lists 2.58% potassium for the crust alone. Other elements account for 1.14% of the crust and 1.0% in the whole-Earth column.',
        'පෘථිවි පෘෂ්ඨයෙන් 70% පමණ ජලයෙන් වැසී ඇත. බහුතරය ලවණ ජලයයි. මිරිදියෙන් වැඩි කොටස අයිස් හෝ භූගත ජලය ලෙස ඇත. කබොලේ ස්කන්ධයෙන් ඔක්සිජන් හා සිලිකන් වැඩි අතර සමස්ත පෘථිවියේ යකඩ ප්‍රතිශතය වැඩිය. පළමු අගය කබොල සඳහාය. දෙවැන්න මුළු පෘථිවිය සඳහාය. පොතේ දැක්වෙන පරිදි මුළු ජලයෙන් 97.4% ක් පමණ ලවණ ජලය වන අතර 2.6% ක් මිරිදිය වේ. පොටෑසියම් 2.58% යන්න කබොල සඳහා පමණි. වෙනත් මූලද්‍රව්‍ය කබොලෙන් 1.14% ක් හා මුළු පෘථිවියට අදාළ තීරුවේ 1.0% ක් වේ.',
        'O 46.71/29.3% • Si 27.60/14.9% • Al 8.07/2.4% • Fe 5.05/36.9% • Ca 3.65/3.0% • Na 2.75/0.6% • Mg 2.08/7.4% • K 2.58% • 46.71 + 27.60 = 74.31%',
      ],
      [
        'In the carbon cycle plants fix atmospheric CO₂ by photosynthesis. Feeding transfers carbon to animals. Respiration, decomposition and combustion return CO₂. Oceans exchange dissolved CO₂ with air. Carbonate sediments, fossil fuels and biomass store carbon over different timescales. Follow one carbon atom from dissolved CO₂ to carbonate in a shell and eventually to a sedimentary rock. Burning fossil fuels moves stored carbon back to the atmosphere.',
        'කාබන් චක්‍රයේ ශාක ප්‍රභාසංස්ලේෂණයෙන් වායුගෝලීය CO₂ තිර කරයි. ආහාර ඔස්සේ කාබන් සතුන්ට ලැබේ. ශ්වසනය, වියෝජනය හා දහනය CO₂ නැවත මුදාහරියි. සාගර හා වායුගෝලය අතර CO₂ හුවමාරු වේ. කාබනේට අවසාදිත, පොසිල ඉන්ධන හා ජෛව ස්කන්ධය විවිධ කාල පරාස සඳහා කාබන් ගබඩා කරයි. දිය වූ CO₂ හි කාබන් පරමාණුවක් කවචයක කාබනේට් බවටත් පසුව අවසාදිත පාෂාණයක කොටසක් බවටත් පත් වන මාර්ගය සලකන්න. ෆොසිල ඉන්ධන දහනයෙන් ගබඩා වූ කාබන් යළි වායුගෝලයට එක් වේ.',
        '6CO₂ + 6H₂O ⇌ C₆H₁₂O₆ + 6O₂ • CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ • CO₂(g) ⇌ CO₂(aq) • HCO₃⁻ ⇌ H⁺ + CO₃²⁻ • Ca²⁺ + CO₃²⁻ ⇌ CaCO₃(s) • C + O₂ → CO₂',
      ],
      [
        'Photosynthesis replenishes atmospheric oxygen. Aerobic respiration, decay, combustion and oxidation of minerals consume it. Water and carbon dioxide link the oxygen cycle with carbon and water cycles. Oxygen also exchanges between atmosphere and natural waters. Oxygen moves from air into water for aquatic respiration. Oxidation of iron(II) to iron(III) is an example of a non-biological oxygen sink.',
        'ප්‍රභාසංස්ලේෂණයෙන් වායුගෝලයේ ඔක්සිජන් නැවත පිරේ. ස්වායු ශ්වසනය, වියෝජනය, දහනය හා ඛනිජ ඔක්සිකරණය ඔක්සිජන් වැය කරයි. ජලය හා කාබන් ඩයොක්සයිඩ් මගින් ඔක්සිජන් චක්‍රය ජල හා කාබන් චක්‍ර සමග සම්බන්ධ වේ. වාතය හා ජලාශ අතර ද ඔක්සිජන් හුවමාරු වේ. ජලජ ශ්වසනය සඳහා වාතයේ ඔක්සිජන් ජලයේ දිය වේ. යකඩ(II) යකඩ(III) බවට ඔක්සිකරණය වීම ජීවී ක්‍රියාවකින් තොරව ඔක්සිජන් වැය වන අවස්ථාවකි.',
        'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O • 4Fe + 3O₂ → 2Fe₂O₃ • O₂(g) ⇌ O₂(aq) • 4Fe²⁺ + O₂ + 4H⁺ → 4Fe³⁺ + 2H₂O • 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      ],
      [
        'Nitrogen fixation by Rhizobium and Azotobacter, lightning and industrial processes supplies combined nitrogen. Decomposition returns ammonium. Nitrosomonas oxidises ammonium to nitrite, then Nitrobacter oxidises nitrite to nitrate. Plants assimilate nitrate. Denitrification returns nitrogen to air. Rhizobium lives in legume root nodules and Azotobacter is free-living. Plants use absorbed nitrogen to make amino acids and proteins. Feeding passes this nitrogen to animals.',
        'රයිසෝබියම් හා ඇසොටොබැක්ටර් බැක්ටීරියා, අකුණු හා කාර්මික ක්‍රියා මගින් නයිට්‍රජන් තිර වේ. වියෝජනයෙන් ඇමෝනියම් ලැබේ. නයිට්‍රොසොමොනාස් ඇමෝනියම් නයිට්‍රයිට් බවටත් නයිට්‍රොබැක්ටර් නයිට්‍රයිට් නයිට්‍රේට් බවටත් ඔක්සිකරණය කරයි. ශාක නයිට්‍රේට් උකහා ගනී. ඩීනයිට්‍රීකරණයෙන් N₂ වාතයට යයි. රයිසෝබියම් රනිල ශාකවල මූල ගැටිති තුළ ජීවත් වේ. ඇසොටොබැක්ටර් නිදහස්ව ජීවත් වේ. ශාක උරාගත් නයිට්‍රජන් යොදා ඇමයිනෝ අම්ල හා ප්‍රෝටීන සාදයි. ආහාර මගින් ඒවා සතුන් වෙත ලැබේ.',
        'N₂ → NH₃ → NH₄⁺ → NO₂⁻ → NO₃⁻ → N₂ • 2NH₄⁺ + 3O₂ → 2NO₂⁻ + 4H⁺ + 2H₂O • 2NO₂⁻ + O₂ → 2NO₃⁻ • N₂ + 3H₂ ⇌ 2NH₃ • NH₃ + H₂O ⇌ NH₄⁺ + OH⁻ • N₂ + O₂ ⇌ 2NO • 2NO + O₂ → 2NO₂',
      ],
      [
        'Water circulates through evaporation, transpiration, condensation, precipitation, infiltration and runoff. Deforestation and urban surfaces change these flows. Air pollutants include CO from incomplete combustion, sulfur oxides from sulfur-containing fuels and nitrogen oxides from high-temperature combustion. Runoff returns water to rivers and the sea, while infiltration replenishes groundwater. A primary pollutant enters air directly. Secondary pollutants form by atmospheric reactions.',
        'වාෂ්පීභවනය, උත්ස්වේදනය, ඝනීභවනය, වර්ෂණය, පොළොවට කාන්දු වීම හා මතුපිට ගලායාම මගින් ජල චක්‍රය සිදුවේ. වන විනාශය හා නගර මතුපිට මේවා වෙනස් කරයි. අසම්පූර්ණ දහනයෙන් CO ද සල්ෆර් සහිත ඉන්ධනවලින් සල්ෆර් ඔක්සයිඩ ද ඉහළ උෂ්ණත්ව දහනයෙන් නයිට්‍රජන් ඔක්සයිඩ ද වායු දූෂක ලෙස ලැබේ. මතුපිට ගලා යන ජලය ගංගා හා මුහුදට එක් වේ. පස තුළට කාන්දු වන ජලය භූගත ජල සංචිත පුරවයි. ප්‍රාථමික දූෂක කෙළින්ම වාතයට එක් වේ. ද්විතීයික දූෂක වායුගෝලීය ප්‍රතික්‍රියාවලින් සෑදේ.',
        '2C + O₂ → 2CO • S + O₂ → SO₂ • N₂ + O₂ ⇌ 2NO • 2NO + O₂ → 2NO₂ • H₂O(l) ⇌ H₂O(g) • 2H₂S + 3O₂ → 2SO₂ + 2H₂O',
      ],
      [
        'The greenhouse effect arises because incoming short-wave radiation warms the surface, which emits infrared radiation. Water vapour, CO₂, CH₄ and other gases absorb and re-emit infrared radiation. The natural effect keeps Earth warm. Increasing long-lived greenhouse gases enhances warming. The comparison uses an estimated radiating temperature near −18 °C and mean surface temperature near 15 °C. Methane is released from oxygen-poor decomposition, while combustion adds CO₂.',
        'හරිතාගාර ආචරණයේදී කෙටි තරංග සූර්ය විකිරණයෙන් උණු වූ පෘෂ්ඨය අධෝරක්ත විකිරණ නිකුත් කරයි. ජල වාෂ්ප, CO₂, CH₄ ඇතුළු වායු එම විකිරණ අවශෝෂණය කර නැවත නිකුත් කරයි. ස්වාභාවික ආචරණය පෘථිවිය උණුසුම්ව තබයි. දිගු කල් පවතින හරිතාගාර වායු වැඩිවීම ගෝලීය උණුසුම ඉහළ නංවයි. සංසන්දනයේදී විකිරණ උෂ්ණත්වය −18 °C ලෙසත් සාමාන්‍ය පෘෂ්ඨ උෂ්ණත්වය 15 °C ලෙසත් ආසන්නව ගනී. ඔක්සිජන් හිඟ තත්ත්ව යටතේ වියෝජනයෙන් මීතේන් ද දහනයෙන් CO₂ ද එක් වේ.',
        'H₂O • CO₂ • CH₄ • N₂O • O₃ • CFC • −18 °C → +15 °C • ΔT ≈ 33 °C',
      ],
      [
        'Fossil fuel use and forest loss raise atmospheric CO₂. Dissolved CO₂ makes ordinary rain mildly acidic, around pH 5.6. Oxidation of sulfur and nitrogen oxides produces sulfuric and nitric acids, lowering rainwater pH further. Sulfur dioxide can also be oxidised in cloud droplets.',
        'පොසිල ඉන්ධන දහනය හා වන විනාශය වායුගෝලීය CO₂ වැඩි කරයි. දියවූ CO₂ නිසා සාමාන්‍ය වැසි ජලය pH 5.6 ආසන්නයේ ආම්ලිකය. සල්ෆර් හා නයිට්‍රජන් ඔක්සයිඩ ඔක්සිකරණයෙන් සල්ෆියුරික් හා නයිට්‍රික් අම්ල සෑදී අම්ල වැසි ඇතිවේ. වලාකුළු ජල බිඳිති තුළ ද SO₂ ඔක්සිකරණය විය හැකිය.',
        '2SO₂ + O₂ → 2SO₃ • SO₃ + H₂O → H₂SO₄ • SO₂ + H₂O₂ → H₂SO₄ • 4NO₂ + O₂ + 2H₂O → 4HNO₃ • CO₂ + H₂O ⇌ H₂CO₃ • H₂CO₃ + H₂O ⇌ H₃O⁺ + HCO₃⁻ • HCO₃⁻ + H₂O ⇌ H₃O⁺ + CO₃²⁻ • 2SO₂ + 2H₂O + O₂ → 2H₂SO₄ • 3NO₂ + H₂O → 2HNO₃ + NO • HNO₃ + H₂O → H₃O⁺ + NO₃⁻',
      ],
      [
        'Acid rain acidifies lakes, leaches calcium and magnesium from soils, increases mobility of aluminium ions and erodes carbonate stone. Limestone, magnesite and dolomite consume acid. One proton per carbonate forms hydrogencarbonate and a second releases carbon dioxide. One mole of dolomite contains two carbonate groups, so complete neutralisation requires twice the acid needed for one mole of calcium carbonate.',
        'අම්ල වැසි ජලාශ ආම්ලික කර පසෙන් කැල්සියම් හා මැග්නීසියම් සෝදා හරියි. ඇලුමිනියම් අයන සංචලනය වැඩිකර කාබනේට පාෂාණ ඛාදනය කරයි. හුණුගල්, මැග්නසයිට් හා ඩොලමයිට් අම්ල උදාසීන කරයි. එක් ප්‍රෝටෝනයෙන් හයිඩ්‍රජන්කාබනේට් ද දෙවැන්නෙන් කාබන් ඩයොක්සයිඩ් ද ලැබේ. ඩොලමයිට් මවුලයක කාබනේට් කාණ්ඩ දෙකක් ඇති බැවින් පූර්ණ උදාසීනකරණයට කැල්සියම් කාබනේට් මවුලයකට අවශ්‍ය අම්ල ප්‍රමාණය මෙන් දෙගුණයක් අවශ්‍යය.',
        'CaCO₃ + H⁺ → Ca²⁺ + HCO₃⁻ • MgCO₃ + 2H⁺ → Mg²⁺ + CO₂ + H₂O • CaMg(CO₃)₂ + 4H⁺ → Ca²⁺ + Mg²⁺ + 2CO₂ + 2H₂O • MgCO₃ + H⁺ → Mg²⁺ + HCO₃⁻ • CaMg(CO₃)₂ + 2H⁺ → Ca²⁺ + Mg²⁺ + 2HCO₃⁻ • HCO₃⁻ + H⁺ → CO₂ + H₂O • CaCO₃ + 2H⁺ → Ca²⁺ + CO₂ + H₂O',
      ],
      [
        'In photochemical smog, sunlight splits NO₂ and atomic oxygen forms ozone with O₂ and a third body M. Hydrocarbon-derived radicals convert NO to NO₂ without using ozone, so ozone builds up. Other secondary pollutants include peroxyacetyl nitrate and aldehydes. Sunlight and stagnant air favour accumulation. NO₂ absorbs light. M carries away excess energy without being consumed. Ozone near the ground is a pollutant and can damage leaves and rubber.',
        'ප්‍රකාශ රසායනික ධූමිකාවේදී හිරු එළියෙන් NO₂ බිඳී ලැබෙන පරමාණුක ඔක්සිජන් O₂ හා තෙවන අංශුවක් M සමග ඕසෝන් සාදයි. හයිඩ්‍රොකාබන මුක්ත ඛණ්ඩ ඕසෝන් වැය නොකර NO සිට NO₂ සාදන බැවින් ඕසෝන් එකතු වේ. පෙරොක්සිඇසිටයිල් නයිට්‍රේට් හා ඇල්ඩිහයිඩ ද සෑදේ. හිරු එළිය හා නිසල වාතය මෙයට හිතකරය. NO₂ ආලෝකය අවශෝෂණය කරයි. M වැය නොවී අතිරික්ත ශක්තිය ඉවත් කරයි. පොළොව අසල ඕසෝන් දූෂකයක් වන අතර කොළ හා රබර්වලට හානි කළ හැකිය.',
        'NO₂ + hν → NO + O • O + O₂ + M → O₃ + M • NO + O₃ → NO₂ + O₂ • PAN • RO₂· + NO → RO· + NO₂ • CH₃C(O)O₂· + NO₂ ⇌ CH₃C(O)O₂NO₂',
      ],
      [
        'Stratospheric ozone absorbs ultraviolet radiation. Oxygen photolysis supplies atoms for ozone formation. Ozone photolysis also releases oxygen atoms. Chlorine radicals released from CFCs catalyse ozone removal because chlorine is regenerated. The net change converts ozone and atomic oxygen to O₂. Photodissociation absorbs energy. Recombination with oxygen releases it. Cancelling the intermediate XO and regenerated radical X shows why one radical can destroy many ozone molecules.',
        'අපරිවර්තී ගෝලයේ ඕසෝන් පාරජම්බුල විකිරණ උරාගනී. O₂ ප්‍රකාශ විච්ඡේදනයෙන් ඕසෝන් සෑදීමට පරමාණු ලැබේ. O₃ ප්‍රකාශ විච්ඡේදනයෙන් ද ඔක්සිජන් පරමාණු ලැබේ. CFC වලින් ලැබෙන ක්ලෝරීන් මුක්ත ඛණ්ඩ නැවත ජනනය වන බැවින් ඕසෝන් ක්ෂය වීම උත්ප්‍රේරණය කරයි. ශුද්ධ ඵලය O₂ ය. ප්‍රකාශ විඝටනයේදී ශක්තිය අවශෝෂණය වේ. ඔක්සිජන් සමග නැවත සංයෝජනයේදී ශක්තිය නිදහස් වේ. අතරමැදි XO හා නැවත සෑදෙන X මුක්ත ඛණ්ඩය කපා හැරීමෙන් එක් මුක්ත ඛණ්ඩයකට ඕසෝන් අණු රැසක් විනාශ කළ හැකි ආකාරය පැහැදිලි වේ.',
        'O₂ + hν → 2O • O + O₂ + M → O₃ + M • O₃ + hν → O₂ + O • Cl· + O₃ → ClO· + O₂ • ClO· + O → Cl· + O₂ • O₃ + O → 2O₂ • CFCl₃ + hν → ·CFCl₂ + Cl· • X· + O₃ → XO· + O₂ • XO· + O → X· + O₂ • 2O₃ → 3O₂',
      ],
      [
        'Energy conservation, lower fossil fuel use and forest protection reduce net CO₂ emissions. Photosynthesis stores carbon. Incomplete combustion of hydrocarbons gives carbon monoxide. Compare the oxygen requirement and carbon products of complete and incomplete combustion of butane. For complete combustion one mole of butane needs 6.5 moles of oxygen. The second equation supplies only six, so one of the four carbon atoms leaves as CO.',
        'බලශක්ති සංරක්ෂණය, පොසිල ඉන්ධන භාවිතය අඩු කිරීම හා වනාන්තර ආරක්ෂාව ශුද්ධ CO₂ විමෝචනය අඩු කරයි. ප්‍රභාසංස්ලේෂණයෙන් කාබන් ගබඩා වේ. හයිඩ්‍රොකාබන අසම්පූර්ණ දහනයෙන් කාබන් මොනොක්සයිඩ් සෑදේ. බියුටේන් පූර්ණ හා අසම්පූර්ණ දහනයේ ඔක්සිජන් අවශ්‍යතාව හා කාබන් ඵල සසඳන්න. බියුටේන් මවුලයක් පූර්ණ දහනයට O₂ මවුල 6.5 ක් අවශ්‍යය. දෙවන දහන සමීකරණයේ ලැබෙන්නේ මවුල හයක් පමණක් බැවින් කාබන් පරමාණු හතරෙන් එකක් CO ලෙස පිට වේ.',
        '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ • 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O • C₄H₁₀ + 6O₂ → 3CO₂ + CO + 5H₂O • n(O₂)/n(C₄H₁₀) = 13/2 = 6.5 • 2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O',
      ],
      [
        'Fuel-rich mixtures increase CO formation. Temperature and oxygen availability affect NOₓ formation. Flue-gas scrubbers remove SO₂ with limestone or lime. Calcium sulfite oxidises to gypsum. Magnesium oxide and sodium sulfite systems can regenerate the absorbent. The magnesium and sodium processes release a concentrated stream of SO₂ on regeneration. The restored absorbent can return to the scrubber. The calcium route yields a solid sulfate product.',
        'ඉන්ධන බහුල මිශ්‍රණවල CO සෑදීම වැඩිය. උෂ්ණත්වය හා ඔක්සිජන් ප්‍රමාණය NOₓ සෑදීමට බලපායි. දුම් වායු පිරිසිදු කිරීමේදී හුණුගල් හෝ හුණු SO₂ අවශෝෂණය කරයි. කැල්සියම් සල්ෆයිට් ඔක්සිකරණයෙන් ජිප්සම් සෑදේ. මැග්නීසියම් ඔක්සයිඩ් හා සෝඩියම් සල්ෆයිට් පද්ධතිවල අවශෝෂකය නැවත ලබාගත හැකිය. මැග්නීසියම් හා සෝඩියම් ක්‍රමවල අවශෝෂකය යළි ලබා ගන්නා විට සාන්ද්‍ර SO₂ වායු ධාරාවක් ලැබේ. අවශෝෂකය නැවත වායු සෝදනයට යැවිය හැකිය. කැල්සියම් ක්‍රමයේ ඝන සල්ෆේට ඵලයක් ලැබේ.',
        'CaCO₃ + SO₂ → CaSO₃ + CO₂ • CaO + SO₂ → CaSO₃ • 2CaSO₃ + O₂ + 4H₂O → 2CaSO₄·2H₂O • MgO + SO₂ ⇌ MgSO₃ • Na₂SO₃ + H₂O + SO₂ ⇌ 2NaHSO₃ • MgSO₃ → MgO + SO₂ • 2NaHSO₃ → Na₂SO₃ + H₂O + SO₂',
      ],
      [
        'A three-way catalytic converter in a petrol vehicle reduces nitrogen oxides to nitrogen while oxidising CO and unburnt hydrocarbons to CO₂ and water. Platinum, palladium and rhodium provide catalytic surfaces. The converter works best once warm with the air–fuel ratio near the stoichiometric value. In the reaction with NO, nitrogen changes from +2 to 0 while carbon in CO changes from +2 to +4. Too little oxygen impedes CO oxidation. Excess oxygen makes NO reduction less effective.',
        'පෙට්‍රල් වාහනයක ත්‍රිමාර්ග උත්ප්‍රේරක පරිවර්තකය නයිට්‍රජන් ඔක්සයිඩ නයිට්‍රජන් බවට ඔක්සිහරණය කරන අතර CO හා නොදැවුණු හයිඩ්‍රොකාබන CO₂ හා ජලය බවට ඔක්සිකරණය කරයි. ප්ලැටිනම්, පැලේඩියම් හා රෝඩියම් උත්ප්‍රේරක පෘෂ්ඨ සපයයි. උණුසුම් වූ විට හා වාත ඉන්ධන අනුපාතය ස්ටොයිකියෝමිතික අගය අසල විට ක්‍රියාව වඩාත් හොඳය. NO සමග ප්‍රතික්‍රියාවේදී නයිට්‍රජන්හි ඔක්සිකරණ අංකය +2 සිට 0 දක්වාත් CO හි කාබන්වල එය +2 සිට +4 දක්වාත් වෙනස් වේ. ඔක්සිජන් අඩු නම් CO ඔක්සිකරණය අඩුවේ. ඔක්සිජන් අධික නම් NO ඔක්සිහරණය අඩුවේ.',
        '2NO + 2CO → N₂ + 2CO₂ • 2CO + O₂ → 2CO₂ • C₇H₁₆ + 11O₂ → 7CO₂ + 8H₂O • Pt • Pd • Rh • 2NO₂ + 4CO → N₂ + 4CO₂',
      ],
    ],
  },
]
