import { Fragment, useState, useEffect } from 'react'
import { Popover, Transition, PopoverPanel, PopoverButton } from '@headlessui/react'
import { Bars3Icon } from '@heroicons/react/20/solid'
import { Link } from 'react-router-dom'
import { User } from '../types'
import { useQueryClient } from '@tanstack/react-query'

type NavMenuProps = {
  name: User['name']
}

export default function NavMenu({ name }: NavMenuProps) {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const queryClient = useQueryClient();

  const logout = () => {
    localStorage.removeItem('AUTH_TOKEN');
    queryClient.invalidateQueries({ queryKey: ['user'] });
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <Popover className="relative">
      <PopoverButton className="inline-flex items-center gap-x-1 text-sm font-semibold leading-6 p-1 rounded-lg bg-blue-600 hover:bg-gray-500">
        <Bars3Icon className="w-8 h-8 text-white" />
      </PopoverButton>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-200"
        enterFrom="opacity-0 translate-y-1"
        enterTo="opacity-100 translate-y-0"
        leave="transition ease-in duration-150"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 translate-y-1"
      >
        <PopoverPanel className="absolute left-1/2 z-10 mt-5 flex w-screen lg:max-w-min -translate-x-1/2 lg:-translate-x-48">
          <div className="w-full lg:w-56 shrink rounded-xl bg-white dark:bg-gray-800 p-4 text-sm font-semibold leading-6 text-gray-900 dark:text-gray-200 shadow-lg ring-1 ring-gray-900/5">
            <p className="text-center">Hola: {name}</p>
            <Link to="/profile" className="block p-2 hover:text-blue-500">
              Mi Perfil
            </Link>
            <Link to="/" className="block p-2 hover:text-blue-500">
              Mis Proyectos
            </Link>
            <button
              className="block p-2 hover:text-blue-500"
              type="button"
              onClick={logout}
            >
              Cerrar Sesión
            </button>
            <button
              className="block p-2 hover:text-blue-500"
              type="button"
              onClick={toggleTheme}
            >
              Cambiar a {isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}
            </button>
          </div>
        </PopoverPanel>
      </Transition>
    </Popover>
  );
}