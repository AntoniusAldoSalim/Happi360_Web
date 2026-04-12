'use client'

const variants = {
  burgundy: 'bg-burgundy text-white hover:bg-opacity-90',
  golden:   'bg-golden text-white hover:bg-opacity-90',
  pink:     'bg-pink text-burgundy hover:bg-opacity-90',
  orange:   'bg-orange text-white hover:bg-opacity-90',
  rose:     'bg-rose text-white hover:opacity-90',
  outline:  'bg-white border-2 border-burgundy text-burgundy hover:bg-beige',
}

export default function Button({ children, variant = 'burgundy', className = '', ...props }) {
  return (
    <button
      className={`
        px-6 py-2.5 rounded-full font-bold text-sm transition-all self-start
        ${variants[variant] ?? variants.burgundy}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  )
}
