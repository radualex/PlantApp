import classNames from 'classnames';
import React from 'react';
import { Sprout } from 'lucide-react';

// Components
import AuthCtas from '../AuthCtas';

// Styles
import styles from './styles.module.css';

interface Props extends React.ComponentProps<'header'> {}

const LandingHeader: React.FunctionComponent<Props> = ({ className, ...props }) => {
    const classes = classNames(styles.root, className);

    return (
        <header {...props} className={classes}>
            <div className={styles.inner}>
                <span className={styles.wordmark}>
                    <Sprout size="1.375rem" aria-hidden />
                    Sprout
                </span>
                <AuthCtas />
            </div>
        </header>
    );
};

export default LandingHeader;
