// Sarvesh Saranyan
// ITMD 541-01 Graduate Student

(function () {
  "use strict";

  console.log("Lab 4 script running...");

  // Helper: find first element by exact trimmed text
  function findElementByText(selector, text) {
    const elements = document.querySelectorAll(selector);
    for (const el of elements) {
      if (el.textContent.trim() === text) return el;
    }
    return null;
  }

  // Helper: find first element containing text
  function findElementContainingText(selector, text) {
    const elements = document.querySelectorAll(selector);
    for (const el of elements) {
      if (el.textContent.includes(text)) return el;
    }
    return null;
  }

  // Helper: get section heading by text, then nearest section/container
  function findSectionByHeadingText(headingText) {
    const headings = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
    for (const heading of headings) {
      if (heading.textContent.trim().includes(headingText)) {
        return (
          heading.closest("section") ||
          heading.parentElement ||
          heading
        );
      }
    }
    return null;
  }

  // Helper: safe style injection only once
  function appendStyleOnce(id, cssText) {
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent = cssText;
    document.head.appendChild(style);
  }

  // 1a. Change the main headline text in the hero section.
  const heroHeadline = findElementContainingText("h1", "Elevate Your Brand");
  if (heroHeadline) {
    heroHeadline.textContent = "Uplift Your Brand with Stellar Marketing";
    console.log("1a complete: hero headline updated");
  } else {
    console.log("1a warning: hero headline not found");
  }

  // 1b. Change the line of text below the hero headline.
  if (heroHeadline) {
    const possibleSubhead =
      heroHeadline.nextElementSibling &&
      heroHeadline.nextElementSibling.tagName.toLowerCase() === "p"
        ? heroHeadline.nextElementSibling
        : heroHeadline.parentElement.querySelector("p");

    if (possibleSubhead) {
      possibleSubhead.innerHTML =
        'Utilize cutting-edge strategies from Stellar Marketing to help your business <strong><em>thrive</em></strong> and <strong><em>excel</em></strong>.';
      console.log("1b complete: hero subheadline updated");
    } else {
      console.log("1b warning: hero subheadline not found");
    }
  }

  // 1c. Change the image in the background of the hero.
  const heroSection =
    (heroHeadline && heroHeadline.closest("section")) ||
    (heroHeadline && heroHeadline.parentElement) ||
    document.querySelector("section");

  if (heroSection) {
    heroSection.style.backgroundImage = 'url("https://picsum.photos/id/683/1280/720")';
    heroSection.style.backgroundSize = "cover";
    heroSection.style.backgroundPosition = "center";
    heroSection.style.backgroundRepeat = "no-repeat";
    console.log("1c complete: hero background image updated");
  } else {
    console.log("1c warning: hero section not found");
  }

  // 1d. Remove the “Get Started” CTA from the hero.
  const getStartedLink = findElementByText("a, button", "Get Started");
  if (getStartedLink) {
    getStartedLink.remove();
    console.log("1d complete: Get Started CTA removed");
  } else {
    console.log("1d warning: Get Started CTA not found");
  }

  // 1e. Change the background color of the nav bar to match the footer.
  const navBar = document.querySelector("nav");
  const footer = document.querySelector("footer");
  if (navBar && footer) {
    const footerBg = window.getComputedStyle(footer).backgroundColor;
    navBar.style.backgroundColor = footerBg;
    console.log("1e complete: navbar background color matched footer");
  } else {
    console.log("1e warning: nav or footer not found");
  }

  // 2a. In the services section change the icons color to (#47C714).
  const servicesSection = findSectionByHeadingText("Our Services");
  if (servicesSection) {
    const serviceIcons = servicesSection.querySelectorAll(".material-symbols-outlined");
    serviceIcons.forEach((icon) => {
      icon.style.color = "#47C714";
    });
    console.log("2a complete: services icons color changed");
  } else {
    console.log("2a warning: services section not found");
  }

  // 2b. Change the digital marketing icon to use 'ads_click'.
  if (servicesSection) {
    const serviceCards = servicesSection.querySelectorAll("h3");
    let digitalMarketingHeading = null;

    for (const heading of serviceCards) {
      if (heading.textContent.trim() === "Digital Marketing") {
        digitalMarketingHeading = heading;
        break;
      }
    }

    if (digitalMarketingHeading) {
      const card =
        digitalMarketingHeading.closest(".card") ||
        digitalMarketingHeading.parentElement;

      if (card) {
        const icon = card.querySelector(".material-symbols-outlined");
        if (icon) {
          icon.textContent = "ads_click";
          icon.style.color = "#47C714";
          console.log("2b complete: digital marketing icon changed to ads_click");
        } else {
          console.log("2b warning: digital marketing icon not found");
        }
      }
    } else {
      console.log("2b warning: digital marketing card not found");
    }
  }

  // 3a. In the specialized marketing solutions section make the layout 4 across at >= 1024px.
  const specializedSection = findSectionByHeadingText("Specialized Marketing Solutions");
  if (specializedSection) {
    const sectionImages = specializedSection.querySelectorAll("img");

    if (sectionImages.length >= 4) {
      const firstTile =
        sectionImages[0].closest(".col") ||
        sectionImages[0].closest("[class*='col-']") ||
        sectionImages[0].parentElement;

      const tileParent =
        firstTile && firstTile.parentElement ? firstTile.parentElement : null;

      if (tileParent) {
        if (!tileParent.id) {
          tileParent.id = "specialized-solutions-grid";
        }

        appendStyleOnce(
          "lab4-specialized-layout-style",
          `
          @media (min-width: 1024px) {
            #${tileParent.id} {
              display: grid !important;
              grid-template-columns: repeat(4, 1fr) !important;
              gap: 1.5rem !important;
              align-items: start;
            }

            #${tileParent.id} > * {
              width: 100% !important;
              max-width: 100% !important;
              margin: 0 !important;
            }
          }
          `
        );

        console.log("3a complete: specialized solutions layout updated to 4 across");
      } else {
        console.log("3a warning: specialized solutions tile container not found");
      }
    } else {
      console.log("3a warning: specialized solutions images not found");
    }
  } else {
    console.log("3a warning: specialized marketing solutions section not found");
  }

  // 3b. In the same section change the Musicians image.
  if (specializedSection) {
    const headings = specializedSection.querySelectorAll("h3");
    let musiciansHeading = null;

    for (const heading of headings) {
      if (heading.textContent.trim() === "Musicians") {
        musiciansHeading = heading;
        break;
      }
    }

    if (musiciansHeading) {
      const musiciansTile =
        musiciansHeading.closest(".col") ||
        musiciansHeading.parentElement;

      if (musiciansTile) {
        const musiciansImage = musiciansTile.querySelector("img");
        if (musiciansImage) {
          musiciansImage.src = "https://picsum.photos/id/453/400/300";
          musiciansImage.alt = "Musicians";
          console.log("3b complete: Musicians image updated");
        } else {
          console.log("3b warning: Musicians image not found");
        }
      } else {
        console.log("3b warning: Musicians tile not found");
      }
    } else {
      console.log("3b warning: Musicians heading not found");
    }
  }

  // 4a. Graduate Students requirement (ITMD 541): prevent broken submit and show alerts.
  const contactHeading = findElementContainingText("h2, h3", "Contact Us");
  const contactForm =
    (contactHeading && contactHeading.parentElement.querySelector("form")) ||
    document.querySelector("form");

  if (contactForm) {
    // Remove any old listener by cloning the form and replacing it
    const newForm = contactForm.cloneNode(true);
    contactForm.parentNode.replaceChild(newForm, contactForm);

    const nameInput =
      newForm.querySelector('input[type="text"]') ||
      newForm.querySelector('input[name*="name" i]') ||
      newForm.querySelector("input");

    const emailInput =
      newForm.querySelector('input[type="email"]') ||
      newForm.querySelector('input[name*="email" i]');

    newForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";

      if (name && email) {
        alert(`Thank you, ${name}! We will be in touch with you shortly at ${email}.`);
      } else {
        alert("Please provide a name and email.");
      }
    });

    console.log("4a complete: form submission behavior updated");
  } else {
    console.log("4a warning: contact form not found");
  }

  // 5. Copyright change.
  if (footer) {
    const footerTextElement = findElementContainingText("footer *", "© 2024");
    if (footerTextElement) {
      footerTextElement.textContent = "© 2024 Stellar Marketing Agency. All rights reserved.";
      console.log("5 complete: copyright text updated");
    } else {
      footer.textContent = footer.textContent.replace(
        /©\s*2024.*$/m,
        "© 2024 Stellar Marketing Agency. All rights reserved."
      );
      console.log("5 complete: copyright text updated using fallback");
    }
  } else {
    console.log("5 warning: footer not found");
  }

  console.log("Lab 4 script finished.");
})();