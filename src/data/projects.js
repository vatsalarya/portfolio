// Add a project by adding an object to the right category.
// `img` can be a full URL or an imported local image.
export const projectCategories = [
  {
    id: 'webapps',
    label: 'Web Apps',
    projects: [
      { id: 'music-player', title: 'Music Player Web App', img: 'https://i.ibb.co/ZWKxNQV/music.png' },
      { id: 'investments-tracker', title: 'Investments Tracker', img: 'https://i.ibb.co/23HQj9x/Screenshot-43.png' },
      { id: 'courses-website', title: 'Courses Website', img: 'https://i.ibb.co/FV7zhNW/Screenshot-55.png' },
      { id: 'personal-website', title: 'Personal Website', img: 'https://i.ibb.co/dLsw0PY/Screenshot-45.png' },
    ],
  },
  {
    id: 'websites',
    label: 'Websites',
    projects: [
      { id: 'dog-dating', title: 'Dog Dating Website', img: 'https://i.ibb.co/jTrh69R/Screenshot-51.png' },
      { id: 'drum-kit', title: 'Drum Kit', img: 'https://i.ibb.co/XxzRFJY/Screenshot-46.png' },
      { id: 'todo-list', title: 'Todo List', img: 'https://i.ibb.co/1qkZ3QY/Screenshot-50.png' },
    ],
  },
  {
    id: 'other',
    label: 'Other Apps',
    projects: [
      {
        id: 'file-encrypter',
        title: 'File encrypter/decrypter and password manager',
        img: 'https://i.ibb.co/WpDdbvh/Screenshot-57.png',
      },
    ],
  },
]
