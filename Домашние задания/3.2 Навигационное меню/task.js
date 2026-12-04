'use strict';

const links = document.querySelectorAll('.menu__link');

Array.from(links).forEach((link) => {
  link.addEventListener('click', function (event) {
    const parentItem = this.closest('.menu__item');

    const subMenu = parentItem.querySelector('.menu_sub');

    if (!subMenu) {
      return;
    }

    event.preventDefault();

    let rootMenu = this.closest('.menu');
    while (rootMenu && rootMenu.classList.contains('menu_sub')) {
      rootMenu = rootMenu.parentElement.closest('.menu');
    }

    if (rootMenu) {
      const activeMenus = rootMenu.querySelectorAll('.menu_sub.menu_active');
      Array.from(activeMenus).forEach((activeMenu) => {
        if (activeMenu !== subMenu) {
          activeMenu.classList.remove('menu_active');
        }
      });
    }

    subMenu.classList.toggle('menu_active');
  });
});