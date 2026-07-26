function Input({
    label,
    type = "text",
    value,
    onChange,
    placeholder,
    icon
}) {

    return (

        <div className="mb-5">

            <label className="block text-sm font-semibold mb-2 text-slate-700">

                {label}

            </label>

            <div className="relative">

                {icon && (
                    <span className="absolute left-4 top-3.5 text-slate-400">
                        {icon}
                    </span>
                )}

                <input
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="
                    w-full
                    rounded-xl
                    border
                    border-slate-300
                    bg-white
                    py-3
                    pl-11
                    pr-4
                    outline-none
                    transition-all
                    duration-300
                    focus:border-blue-500
                    focus:ring-4
                    focus:ring-blue-100
                "
                />

            </div>

        </div>

    );

}

export default Input;