import Logo from '../../assets/numly-logo2.png'

export function Loader() {
    return (
        <div className="fixed inset-0 z-50 flex flex-col gap-4 items-center justify-center bg-bg-dark">
            <img src={Logo} alt="Logo" className=" w-30 animate-pulse" />
            <div
                className="
                    h-15
                    w-15
                    animate-spin
                    rounded-full
                    border-4
                    border-border-dark
                    border-t-muted-light
                "
            />
        </div>
    );
}