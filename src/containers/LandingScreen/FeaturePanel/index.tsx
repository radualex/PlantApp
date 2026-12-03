import classNames from 'classnames';
import React from 'react';

// Constants
import { FEATURES } from './constants';

// Styles
import styles from './styles.module.css';

interface Props extends React.ComponentProps<'section'> {}

const FeaturePanel: React.FunctionComponent<Props> = ({ className, ...props }) => {
    const classes = classNames(styles.root, className);

    return (
        <section {...props} className={classes} aria-labelledby="what-h">
            <div className={styles.container}>
                <div className={styles.head}>
                    <h2 id="what-h" className={styles.heading}>
                        <span className={styles.secNum} aria-hidden="true">01</span>
                        What it does
                    </h2>
                </div>
                <ul className={styles.panel}>
                    {FEATURES.map((feature) => {
                        return (
                            <li key={feature.title} className={styles.row}>
                                <span className={styles.icon}>
                                    <feature.icon size="1.5rem" aria-hidden />
                                </span>
                                <h3 className={styles.title}>{feature.title}</h3>
                                <p className={styles.text}>{feature.text}</p>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default FeaturePanel;
