import { Text, SafeAreaView, StyleSheet,View,Image,TouchableOpacity  } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
// import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <SafeAreaView>
      <View style= {styles.section1}>
        <View style={styles.sec1row1}>
          <Image style={styles.image} source={require('./assets/book.png')}/>
            <View style= {styles.sec1content}>
              <Text>Nguyen ham tich phan va ung dung</Text>
              <Text>Cung cap boi tiki trading</Text>
              <Text>141.800</Text>
              <Text>141.000</Text>
              <View style= {styles.quantityrow}>
                <View style= {styles.quantitysection}>
                  <Image source= {require('./assets/btnminus.png')}/>
                  <Text>1</Text>
                  <Image source= {require('./assets/btnadd.png')}/>
                </View>
                <TouchableOpacity>Mua sau</TouchableOpacity>
              </View>
            </View>
        </View>

        <View style={styles.sec1row2}>
          <Text>Ma giam gia</Text>
          <Text>aaas</Text>
        </View>

      </View>

      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  image: {
    width:100,
    height: 80
  },
  section1: {
    flex: 1,
    flexDirection: 'column'
  },
  sec1row1:{
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center'
  },

  sec1content:{
    marginLeft: 4,
    flex: 1,
    flexDirection: 'column',
    rowGap: 2
  },
  quantityrow:{
    flex: 1,
    flexDirection: 'row',
  },
  quantitysection:{
    flex: 1,
    flexDirection: 'row',
    gap: 8
  },

  sec1row2: {
    flex: 1,
    flexDirection: 'row'
  }
  
});
