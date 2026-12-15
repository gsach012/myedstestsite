
export default function decorate(block) {
  // Get the heading
  const heading = block.querySelector('h1');

  // Get the paragraph
  const paragraph = block.querySelector('p');

  // Add a custom class
  block.classList.add('hero-container');

  // Decorate heading
  if (heading) {
    heading.classList.add('hero-title');
  }

  // Decorate description
  if (paragraph) {
    paragraph.classList.add('hero-description');
  }
}
