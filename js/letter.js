export function initLetter(letter) {
  const container = document.querySelector('#birthday-letter');
  const heading = document.createElement('h3');
  heading.textContent = letter.heading;
  container.append(heading);
  letter.paragraphs.forEach(text => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    container.append(paragraph);
  });
  const signoff = document.createElement('p');
  signoff.className = 'signoff';
  signoff.textContent = letter.signoff;
  container.append(signoff);
}
