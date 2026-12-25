export interface NavIcon {
  viewBox: string;
  fill?: string;
  /** Optional optical inset for icons that touch all four edges of their viewBox. */
  fullBleed?: boolean;
  /** Cleaned inline SVG inner markup with currentColor fills/strokes. */
  inner: string;
}

export interface NavDropdownItem {
  label: string;
  description: string;
  href: string;
  icon: NavIcon;
}

export interface NavColumn {
  heading: string;
  items: NavDropdownItem[];
}

export interface NavFeaturedCard {
  heading: string;
  title: string;
  description: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  variant: 'work' | 'guide';
}

export interface NavBottomStrip {
  text: string;
  linkLabel: string;
  href: string;
}

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  visible: boolean;
  kind: 'link';
}

export interface NavDropdownMenu {
  id: string;
  label: string;
  visible: boolean;
  kind: 'dropdown';
  columns: NavColumn[];
  featured?: NavFeaturedCard;
  bottomStrip?: NavBottomStrip;
}

export type TopNavItem = NavLinkItem | NavDropdownMenu;

/** Inline SVG icons sourced from src/assets/icons/ (black/unset fills/strokes -> currentColor). */
export const navIcons = {
  compass: {
    viewBox: '0 0 1024 1024',
    fill: 'none',
    inner:
      '<path d="M512 140c-205.4 0-372 166.6-372 372s166.6 372 372 372 372-166.6 372-372-166.6-372-372-372zM327.6 701.7c-2 0.9-4.4 0-5.3-2.1-0.4-1-0.4-2.2 0-3.2L421 470.9 553.1 603l-225.5 98.7z m375.1-375.1L604 552.1 471.9 420l225.5-98.7c2-0.9 4.4 0 5.3 2.1 0.4 1 0.4 2.1 0 3.2z" fill="none"/><path d="M322.3 696.4c-0.4 1-0.4 2.2 0 3.2 0.9 2.1 3.3 3 5.3 2.1L553.1 603 421 470.9l-98.7 225.5z m375.1-375.1L471.9 420 604 552.1l98.7-225.5c0.4-1.1 0.4-2.2 0-3.2-0.9-2.1-3.3-3-5.3-2.1z" fill="currentColor"/><path d="M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64z m0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" fill="currentColor"/>',
  },
  colorPalette: {
    viewBox: '0 0 24 24',
    fill: 'none',
    inner:
      '<path d="M14 12.5001C14 13.3285 13.3284 14.0001 12.5 14.0001C11.6716 14.0001 11 13.3285 11 12.5001C11 11.6717 11.6716 11.0001 12.5 11.0001C13.3284 11.0001 14 11.6717 14 12.5001Z" fill="currentColor"/><path d="M16.5 10.0001C17.3284 10.0001 18 9.32854 18 8.50011C18 7.67169 17.3284 7.00011 16.5 7.00011C15.6716 7.00011 15 7.67169 15 8.50011C15 9.32854 15.6716 10.0001 16.5 10.0001Z" fill="currentColor"/><path d="M13 6.50011C13 7.32854 12.3284 8.00011 11.5 8.00011C10.6716 8.00011 10 7.32854 10 6.50011C10 5.67169 10.6716 5.00011 11.5 5.00011C12.3284 5.00011 13 5.67169 13 6.50011Z" fill="currentColor"/><path d="M7.50001 12.0001C8.32844 12.0001 9.00001 11.3285 9.00001 10.5001C9.00001 9.67169 8.32844 9.00011 7.50001 9.00011C6.67158 9.00011 6.00001 9.67169 6.00001 10.5001C6.00001 11.3285 6.67158 12.0001 7.50001 12.0001Z" fill="currentColor"/><path d="M14 17.5001C14 18.3285 13.3284 19.0001 12.5 19.0001C11.6716 19.0001 11 18.3285 11 17.5001C11 16.6717 11.6716 16.0001 12.5 16.0001C13.3284 16.0001 14 16.6717 14 17.5001Z" fill="currentColor"/><path d="M7.50001 17.0001C8.32844 17.0001 9.00001 16.3285 9.00001 15.5001C9.00001 14.6717 8.32844 14.0001 7.50001 14.0001C6.67158 14.0001 6.00001 14.6717 6.00001 15.5001C6.00001 16.3285 6.67158 17.0001 7.50001 17.0001Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11.5017 1.02215C15.4049 0.791746 19.5636 2.32444 21.8087 5.41131C22.5084 6.37324 22.8228 7.63628 22.6489 8.83154C22.471 10.054 21.7734 11.2315 20.4472 11.8945C19.6389 12.2987 18.7731 12.9466 18.2401 13.668C17.7158 14.3778 17.6139 14.9917 17.8944 15.5529C18.4231 16.6102 18.8894 17.9257 18.8106 19.1875C18.7699 19.8375 18.5828 20.4946 18.1664 21.0799C17.7488 21.6667 17.1448 22.1192 16.3714 22.4286C14.6095 23.1333 12.6279 23.1643 10.8081 22.8207C8.98579 22.4765 7.24486 21.7421 5.92656 20.8194C4.00568 19.4748 2.47455 17.6889 1.71371 15.4464C0.9504 13.1965 0.995912 10.5851 2.06024 7.65803C3.64355 3.30372 7.56248 1.25469 11.5017 1.02215ZM11.6196 3.01868C8.26589 3.21665 5.18483 4.9176 3.93984 8.34149C3.00414 10.9148 3.01388 13.0536 3.60768 14.8038C4.20395 16.5613 5.42282 18.0255 7.07347 19.1809C8.14405 19.9303 9.6169 20.5604 11.1792 20.8554C12.7442 21.151 14.3181 21.0959 15.6286 20.5716C16.308 20.2999 16.7678 19.8099 16.8145 19.0627C16.8606 18.3245 16.5769 17.3901 16.1056 16.4473C15.3639 14.9639 15.8542 13.5318 16.6315 12.4796C17.4002 11.4391 18.5455 10.6093 19.5528 10.1057C20.2266 9.76878 20.5747 9.19623 20.6697 8.54355C20.7686 7.86365 20.5831 7.12638 20.1913 6.58769C18.4364 4.17486 15.0093 2.81858 11.6196 3.01868Z" fill="currentColor"/>',
  },
  pkg: {
    viewBox: '0 0 24 24',
    fill: 'none',
    inner:
      '<path d="M5.5 8.80835C5.5 8.80835 5 10.6111 5 13.5C5 16.3889 5.38889 18.9167 5.77778 19.2778C6.16667 19.6389 8.88889 20 12 20C15.1111 20 17.8333 19.6389 18.2222 19.2778C18.6111 18.9167 19 16.3889 19 13.5C19 10.6111 18.5 8.80835 18.5 8.80835M5.5 8.80835C6.65798 8.91328 9.19021 9 12 9C14.8098 9 17.342 8.91328 18.5 8.80835M5.5 8.80835C5.19265 8.7805 4.98211 8.75135 4.88889 8.72222C4.44444 8.58333 4 7.61111 4 6.5C4 5.38889 4.44444 4.41667 4.88889 4.27778C5.33333 4.13889 8.44444 4 12 4C15.5556 4 18.6667 4.13889 19.1111 4.27778C19.5556 4.41667 20 5.38889 20 6.5C20 7.61111 19.5556 8.58333 19.1111 8.72222C19.0179 8.75135 18.8074 8.7805 18.5 8.80835M10 13C10 13 10.5 12.5 12 12.5C13.5 12.5 14 13 14 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  megaphone: {
    viewBox: '0 -1 32 32',
    fill: 'none',
    fullBleed: true,
    inner:
      '<g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"><g transform="translate(-206.000000, -310.000000)" fill="currentColor"><path d="M224,330 L227,330 L227,316 L224,316 L224,330 Z M236,310 L229,314.667 L229,331.333 L236,336 C237.104,336 238,335.104 238,334 L238,312 C238,310.896 237.104,310 236,310 L236,310 Z M206,323 C206,326.733 208.561,329.148 212.019,329.81 L212,330 L212,338 C212,339.104 212.896,340 214,340 L217,340 C218.104,340 219,339.104 219,338 L219,330 L222,330 L222,316 L214,316 C209.582,316 206,318.582 206,323 L206,323 Z"/></g></g>',
  },
  shop: {
    viewBox: '0 0 1024 1024',
    fill: 'none',
    inner:
      '<path d="M839.5 344h-655c-0.3 0-0.5 0.2-0.5 0.5v91.2c0 59.8 49 108.3 109.3 108.3 40.7 0 76.2-22 95.1-54.7 2.9-5.1 8.4-8.3 14.3-8.3s11.3 3.2 14.3 8.3c18.8 32.7 54.3 54.7 95 54.7 40.8 0 76.4-22.1 95.1-54.9 2.9-5 8.2-8.1 13.9-8.1h0.6c5.8 0 11 3.1 13.9 8.1 18.8 32.8 54.4 54.9 95.2 54.9C791 544 840 495.5 840 435.7v-91.2c0-0.3-0.2-0.5-0.5-0.5z" fill="none"/><path d="M882 272.1V144c0-17.7-14.3-32-32-32H174c-17.7 0-32 14.3-32 32v128.1c-16.7 1-30 14.9-30 31.9v131.7a177 177 0 0 0 14.4 70.4c4.3 10.2 9.6 19.8 15.6 28.9v345c0 17.6 14.3 32 32 32h676c17.7 0 32-14.3 32-32V535a175 175 0 0 0 15.6-28.9c9.5-22.3 14.4-46 14.4-70.4V304c0-17-13.3-30.9-30-31.9zM214 184h596v88H214v-88z m362 656.1H448V736h128v104.1z m234.4 0H640V704c0-17.7-14.3-32-32-32H416c-17.7 0-32 14.3-32 32v136.1H214V597.9c2.9 1.4 5.9 2.8 9 4 22.3 9.4 46 14.1 70.4 14.1 24.4 0 48-4.7 70.4-14.1 13.8-5.8 26.8-13.2 38.7-22.1 0.2-0.1 0.4-0.1 0.6 0a180.4 180.4 0 0 0 38.7 22.1c22.3 9.4 46 14.1 70.4 14.1s48-4.7 70.4-14.1c13.8-5.8 26.8-13.2 38.7-22.1 0.2-0.1 0.4-0.1 0.6 0a180.4 180.4 0 0 0 38.7 22.1c22.3 9.4 46 14.1 70.4 14.1s48-4.7 70.4-14.1c3-1.3 6-2.6 9-4v242.2zM840 435.7c0 59.8-49 108.3-109.3 108.3-40.8 0-76.4-22.1-95.2-54.9-2.9-5-8.1-8.1-13.9-8.1h-0.6c-5.7 0-11 3.1-13.9 8.1A109.24 109.24 0 0 1 512 544c-40.7 0-76.2-22-95-54.7-3-5.1-8.4-8.3-14.3-8.3s-11.4 3.2-14.3 8.3a109.63 109.63 0 0 1-95.1 54.7C233 544 184 495.5 184 435.7v-91.2c0-0.3 0.2-0.5 0.5-0.5h655c0.3 0 0.5 0.2 0.5 0.5v91.2z" fill="currentColor"/>',
  },
  marketStall: {
    viewBox: '0 0 48 48',
    fill: 'none',
    inner:
      '<path fill-rule="evenodd" clip-rule="evenodd" d="M9.26322 6C8.88541 6 8.54782 6.26219 8.41801 6.65642L6.10958 13.6672C6.03709 13.8874 6 14.1199 6 14.3544V17.1429C6 18.7208 7.15127 20 8.57143 20C9.99159 20 11.1429 18.7208 11.1429 17.1429C11.1429 18.7208 12.2941 20 13.7143 20C15.1344 20 16.2857 18.7208 16.2857 17.1429C16.2857 18.7208 17.437 20 18.8571 20C20.2766 20 21.4274 18.7221 21.4286 17.1452C21.4297 18.7221 22.5805 20 24 20C25.4202 20 26.5714 18.7208 26.5714 17.1429C26.5714 18.7208 27.7227 20 29.1429 20C30.5623 20 31.7131 18.7221 31.7143 17.1452C31.7154 18.7221 32.8663 20 34.2857 20C35.7059 20 36.8571 18.7208 36.8571 17.1429C36.8571 18.7208 38.0084 20 39.4286 20C40.8487 20 42 18.7208 42 17.1429V14.3544C42 14.1199 41.9629 13.8874 41.8904 13.6672L39.582 6.65642C39.4522 6.26218 39.1146 6 38.7368 6H9.26322Z" fill="currentColor"/><path fill-rule="evenodd" clip-rule="evenodd" d="M9 21.4771V28H7.5C7.22386 28 7 28.2239 7 28.5V29.5C7 29.7761 7.22386 30 7.5 30H40.5C40.7761 30 41 29.7761 41 29.5V28.5C41 28.2239 40.7761 28 40.5 28H39V21.4771C38.2366 21.3947 37.5582 21.0941 37 20.6466V28H11V20.6466C10.4418 21.0941 9.7634 21.3947 9 21.4771ZM37.4744 19C37.5716 19.1261 37.6785 19.2427 37.7938 19.3484C38.1337 19.6597 38.5467 19.876 39 19.9605V19H37.4744ZM9 19.9605V19H10.5256C10.4284 19.1261 10.3215 19.2427 10.2062 19.3484C9.86634 19.6597 9.45328 19.876 9 19.9605ZM8.5 31C8.22386 31 8 31.2239 8 31.5V41C8 41.5523 8.44772 42 9 42H39C39.5523 42 40 41.5523 40 41V31.5C40 31.2239 39.7761 31 39.5 31H8.5Z" fill="currentColor"/><path d="M12 25.5C12 25.2239 12.2239 25 12.5 25H15.5C15.7761 25 16 25.2239 16 25.5V27.5C16 27.7761 15.7761 28 15.5 28H12.5C12.2239 28 12 27.7761 12 27.5V25.5Z" fill="currentColor"/><path d="M14 26.5C14 26.2239 14.2239 26 14.5 26H17.5C17.7761 26 18 26.2239 18 26.5V27.5C18 27.7761 17.7761 28 17.5 28H14.5C14.2239 28 14 27.7761 14 27.5V26.5Z" fill="currentColor"/><path d="M22 26.5C22 27.3284 21.3284 28 20.5 28C19.6716 28 19 27.3284 19 26.5C19 25.6716 19.6716 25 20.5 25C21.3284 25 22 25.6716 22 26.5Z" fill="currentColor"/>',
  },
  planet: {
    viewBox: '0 0 16 16',
    fill: 'none',
    fullBleed: true,
    inner:
      '<path d="M2.34313 13.6569C1.78335 13.0971 1.32387 12.475 0.964684 11.8129C0.616724 12.3943 0.344087 12.943 0.180413 13.4311C0.0744537 13.7471 -0.0046342 14.0918 0.000211182 14.433C0.00512994 14.7793 0.101017 15.2121 0.444436 15.5556C0.787856 15.899 1.22074 15.9949 1.56705 15.9998C1.90818 16.0046 2.25291 15.9255 2.56888 15.8196C3.20464 15.6064 3.9433 15.2083 4.72317 14.6997C5.16617 14.4108 5.63715 14.0765 6.12819 13.7023C6.71718 13.8955 7.34639 14 8 14C11.3137 14 14 11.3137 14 8C14 7.34639 13.8955 6.71718 13.7023 6.12819C14.0765 5.63715 14.4108 5.16617 14.6997 4.72317C15.2083 3.9433 15.6064 3.20464 15.8196 2.56888C15.9255 2.25291 16.0046 1.90818 15.9998 1.56705C15.9949 1.22074 15.899 0.787856 15.5556 0.444436C15.2121 0.101017 14.7793 0.00512994 14.433 0.000211182C14.0918 -0.0046342 13.7471 0.0744537 13.4311 0.180413C12.943 0.344088 12.3943 0.616728 11.8129 0.964692C12.475 1.32388 13.0971 1.78336 13.6568 2.34314C13.3784 3.01413 13.0579 3.6038 12.6403 4.19604C12.6359 4.20221 12.6315 4.20838 12.6272 4.21457C11.7592 5.44256 10.5387 6.89539 9.07872 8.38692C8.8506 8.61996 8.62 8.85057 8.38695 9.07868C6.88789 10.546 5.42794 11.7714 4.19603 12.6402C3.60792 13.055 3.00258 13.3649 2.34313 13.6569Z" fill="currentColor"/><path d="M8 2C9.14392 2 10.2131 2.32012 11.1228 2.87567C10.2717 4.11121 8.95721 5.68369 7.32047 7.32043C5.6837 8.9572 4.11121 10.2717 2.87566 11.1227C2.32012 10.2131 2 9.14392 2 8C2 4.68629 4.68629 2 8 2Z" fill="currentColor"/>',
  },
  handshake: {
    viewBox: '0 0 24 24',
    fill: 'none',
    inner:
      '<path d="M22 7.99995H20M20 7.99995H19C17 6.00173 14 3.99974 12 5.99995M20 7.99995V15.9999M12 5.99995L8.99956 9.00158C8.9202 9.08097 8.88052 9.12066 8.84859 9.1558C8.15499 9.91889 8.15528 11.0842 8.84927 11.847C8.88121 11.8821 8.92098 11.9218 9.00031 12.0011C9.07967 12.0804 9.11936 12.1201 9.15449 12.152C9.91743 12.8453 11.0824 12.8452 11.8451 12.1516C11.8802 12.1197 11.9199 12.08 11.9992 12.0007L12.9996 11.0003M12 5.99995C10 3.99974 7 6.0018 5 8.00001H4M2 8.00001H4M4 8.00001V15.9999M20 15.9999V18.9999H22M20 15.9999H17.1716M15 12.9999L16.5 14.4999C16.5796 14.5796 16.6195 14.6194 16.6515 14.6547C17.3449 15.4175 17.3449 16.5824 16.6515 17.3452C16.6195 17.3805 16.5796 17.4203 16.5 17.4999C16.4204 17.5795 16.3805 17.6194 16.3453 17.6515C15.5824 18.3449 14.4176 18.3449 13.6547 17.6515C13.6195 17.6194 13.5796 17.5795 13.5 17.4999L13 16.9999C12.4548 17.5452 12.1821 17.8178 11.888 17.9636C11.3285 18.2408 10.6715 18.2408 10.112 17.9636C9.81788 17.8178 9.54525 17.5452 9 16.9999C8.31085 17.9188 6.89563 17.7912 6.38197 16.7639L6 15.9999H4M4 15.9999V18.9999H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  leaf: {
    viewBox: '0 0 16 16',
    fill: 'none',
    inner:
      '<path d="M12 1C6.47715 1 2 5.02944 2 10V16H4L4 10.5858L8.29289 6.29288L9.70711 7.70709L6 11.4142V13.9556C11.0533 13.504 15 9.66681 15 5L15 1H12Z" fill="currentColor"/>',
  },
  route: {
    viewBox: '0 0 1024 1024',
    fill: 'none',
    inner:
      '<path d="M309.312 810.56a53.376 53.376 0 1 0-106.688 0.064 53.376 53.376 0 0 0 106.688-0.064z m64 0a117.44 117.44 0 0 1-234.688 0 117.312 117.312 0 0 1 234.688 0zM821.312 213.312a53.312 53.312 0 1 0-106.624 0 53.312 53.312 0 0 0 106.624 0z m64 0a117.376 117.376 0 1 1-234.752 0 117.376 117.376 0 0 1 234.752 0zM814.976 661.248A110.976 110.976 0 0 0 704 550.272H362.688A187.776 187.776 0 0 1 229.824 229.76a187.712 187.712 0 0 1 132.8-54.912H512a38.4 38.4 0 1 1 0 76.8H362.688a110.976 110.976 0 0 0 0 221.824H704a187.776 187.776 0 0 1 0 375.488H512a38.464 38.464 0 0 1 0-76.8h192a111.04 111.04 0 0 0 110.912-110.912z" fill="currentColor"/>',
  },
  quote: {
    viewBox: '0 0 24 24',
    fill: 'none',
    inner:
      '<path fill-rule="evenodd" clip-rule="evenodd" d="M9.62231 6.78278C10.0546 6.43909 10.1265 5.81001 9.78277 5.3777C9.43908 4.94539 8.81001 4.87354 8.37769 5.21724C4.73471 8.11342 4 11.8784 4 16C4 17.6569 5.34315 19 7 19C8.65685 19 10 17.6569 10 16C10 14.3432 8.65685 13 7 13C6.71233 13 6.43412 13.0405 6.17076 13.1161C6.5162 10.5872 7.45738 8.50391 9.62231 6.78278ZM20 16C20 17.6569 18.6569 19 17 19C15.3431 19 14 17.6569 14 16C14 11.8784 14.7347 8.11342 18.3777 5.21724C18.81 4.87354 19.4391 4.94539 19.7828 5.3777C20.1265 5.81001 20.0546 6.43909 19.6223 6.78278C17.4574 8.50391 16.5162 10.5872 16.1708 13.1161C16.4341 13.0405 16.7123 13 17 13C18.6569 13 20 14.3432 20 16Z" fill="currentColor"/>',
  },
  chat: {
    viewBox: '0 0 1024 1024',
    fill: 'none',
    inner:
      '<path d="M493.83 849.48H179.68c-20.71 0-33.33-22.78-22.36-40.33l47.34-75.73c10.5-16.79 11.13-37.9 1.69-55.33-25.35-46.84-39.6-100.59-39.19-157.64 1.29-180.3 146.71-324.49 327.01-324.3 180.25 0.18 326.32 146.37 326.32 326.67 0 180.42-146.25 326.67-326.67 326.67z" fill="currentColor" fill-opacity="0.28"/><path d="M506.64 672.07c0-97.92 79.33-177.31 177.22-177.41 97.92-0.11 176.9 78.2 177.6 176.12 0.22 30.98-7.52 60.18-21.29 85.61-5.12 9.46-4.78 20.93 0.92 30.05l25.71 41.13c5.96 9.54-0.9 21.9-12.14 21.9H684.05c-97.98 0-177.41-79.43-177.41-177.41z" fill="currentColor"/>',
  },
  /* Fallback icons kept for Resources (hidden via visible: false) */
  book: {
    viewBox: '0 0 20 20',
    fill: 'none',
    inner:
      '<path d="M3.5 4.5h5a2 2 0 0 1 2 2v9.5a1.5 1.5 0 0 0-1.5-1.5h-5.5v-10Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M16.5 4.5h-5a2 2 0 0 0-2 2v9.5a1.5 1.5 0 0 1 1.5-1.5h5.5v-10Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  play: {
    viewBox: '0 0 20 20',
    fill: 'none',
    inner:
      '<circle cx="10" cy="10" r="7.2" stroke="currentColor" stroke-width="1.5"/><path d="m8.4 7.3 4.6 2.7-4.6 2.7V7.3Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  calendar: {
    viewBox: '0 0 20 20',
    fill: 'none',
    inner:
      '<rect x="3" y="4.5" width="14" height="12" rx="1.8" stroke="currentColor" stroke-width="1.5"/><path d="M3 8.5h14M7 2.8v3M13 2.8v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  },
  checklist: {
    viewBox: '0 0 20 20',
    fill: 'none',
    inner:
      '<path d="m4.5 6.5 1.2 1.2 2.3-2.3M10 6.5h6M4.5 10.5l1.2 1.2 2.3-2.3M10 10.5h6M4.5 14.5l1.2 1.2 2.3-2.3M10 14.5h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  },
  fileText: {
    viewBox: '0 0 20 20',
    fill: 'none',
    inner:
      '<path d="M5.5 3.5h6l3 3v10a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.5 3.5v3h3M7.5 10h5M7.5 13h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  },
} as const satisfies Record<string, NavIcon>;

export const navigationConfig: {
  logo: { label: string; href: string };
  cta: { label: string; href: string; visible: boolean };
  items: TopNavItem[];
} = {
  logo: {
    label: 'Jupiter AI',
    href: '/',
  },
  cta: {
    label: 'Book a free call',
    href: '/contact',
    visible: true,
  },
  items: [
    {
      id: 'work',
      label: 'Work',
      href: '/work',
      visible: true,
      kind: 'link',
    },
    {
      id: 'services',
      label: 'Services',
      visible: true,
      kind: 'dropdown',
      columns: [
        {
          heading: 'Shape your brand',
          items: [
            {
              label: 'Positioning and story',
              description: 'Decide what you want to be known for.',
              href: '/services#positioning',
              icon: navIcons.compass,
            },
            {
              label: 'Name and look',
              description: 'Feel like one brand everywhere.',
              href: '/services#name-and-look',
              icon: navIcons.colorPalette,
            },
            {
              label: 'Packs and labels',
              description: 'Make people want to pick it up.',
              href: '/services#packs',
              icon: navIcons.pkg,
            },
          ],
        },
        {
          heading: 'Take it to people',
          items: [
            {
              label: 'Content and campaigns',
              description: 'Tell your story where buyers are.',
              href: '/services#content',
              icon: navIcons.megaphone,
            },
            {
              label: 'Stores, search and AI',
              description: 'Be easy to find and safe to buy from.',
              href: '/services#stores-search-ai',
              icon: navIcons.shop,
            },
            {
              label: 'Events and spaces',
              description: 'Let people try your brand in person.',
              href: '/services#people',
              icon: navIcons.marketStall,
            },
          ],
        },
      ],
      featured: {
        heading: 'Featured work',
        title: 'Psylish',
        description: '3.5× more orders in three months.',
        href: '/work#psylish',
        imageSrc: '/Workpage/work-hero.png',
        imageAlt: 'Hephaestus collage for selected client work',
        variant: 'work',
      },
      bottomStrip: {
        text: 'Not sure where to start?',
        linkLabel: 'Book a free call',
        href: '/contact',
      },
    },
    {
      id: 'about',
      label: 'About',
      visible: true,
      kind: 'dropdown',
      columns: [
        {
          heading: 'Who we are',
          items: [
            {
              label: 'About Jupiter AI',
              description: 'Who we are and why we started.',
              href: '/about',
              icon: navIcons.planet,
            },
            {
              label: 'Who we help',
              description: 'See if we’re a good fit for your brand.',
              href: '/who-we-help',
              icon: navIcons.handshake,
            },
            {
              label: 'What we believe',
              description: 'Good brands are built on what’s true.',
              href: '/what-we-believe',
              icon: navIcons.leaf,
            },
          ],
        },
        {
          heading: 'Working together',
          items: [
            {
              label: 'How it works',
              description: 'Three steps, from idea to first fans.',
              href: '/#how-it-works',
              icon: navIcons.route,
            },
            {
              label: 'Client stories',
              description: 'What founders say about working with us.',
              href: '/#proof',
              icon: navIcons.quote,
            },
            {
              label: 'Contact',
              description: 'WhatsApp, email or a free call.',
              href: '/contact',
              icon: navIcons.chat,
            },
          ],
        },
      ],
    },
    {
      id: 'resources',
      label: 'Resources',
      visible: false,
      kind: 'dropdown',
      columns: [
        {
          heading: 'Learn',
          items: [
            {
              label: 'Guides',
              description: 'Simple brand advice for new founders.',
              href: '#',
              icon: navIcons.book,
            },
            {
              label: 'Videos',
              description: 'Short lessons on brand, tech and AI.',
              href: '#',
              icon: navIcons.play,
            },
            {
              label: 'Workshops',
              description: 'Learn with us in person.',
              href: '#',
              icon: navIcons.calendar,
            },
          ],
        },
        {
          heading: 'Free tools',
          items: [
            {
              label: 'Brand footprint checklist',
              description: 'What buyers should find when they look you up.',
              href: '#',
              icon: navIcons.checklist,
            },
            {
              label: 'Brand story worksheet',
              description: 'Write your story in one sitting.',
              href: '#',
              icon: navIcons.fileText,
            },
          ],
        },
      ],
      featured: {
        heading: 'Featured guide',
        title: 'What buyers check before they buy',
        description: 'A short guide for new brands.',
        href: '#',
        variant: 'guide',
      },
    },
  ],
};
