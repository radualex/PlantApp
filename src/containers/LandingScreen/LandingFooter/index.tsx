import classNames from 'classnames';
import Link from 'next/link';
import React from 'react';
import { Sprout } from 'lucide-react';

// Styles
import styles from './styles.module.css';

interface Props extends React.ComponentProps<'footer'> {}

const LandingFooter: React.FunctionComponent<Props> = ({ className, ...props }) => {
    const classes = classNames(styles.root, className);

    return (
        <footer {...props} className={classes}>
            <div className={styles.inner}>
                <span className={styles.wordmark} aria-hidden>
                    <Sprout size="1.375rem" aria-hidden />
                    Sprout
                </span>
                <nav className={styles.links} aria-label="Footer account links">
                    <Link href="/login" className={styles.link}>Sign in</Link>
                    <Link href="/signup" className={styles.link}>Create account</Link>
                </nav>
                <p className={styles.note}>Sprout installs to your home screen and behaves like a native app.</p>
            </div>
        </footer>
    );
};

export default LandingFooter;
